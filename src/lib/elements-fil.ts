// ============================================================================
//  LIB : elements-fil — le chargeur du FIL FUSIONNÉ (posts + reposts)
// ----------------------------------------------------------------------------
//  ⚡(v2.4) — fichier AJOUTÉ.
//
//  POURQUOI CE FICHIER ?
//  Le feed doit afficher, dans UNE seule liste triée par date :
//    - les POSTS (originaux et citations)
//    - les REPOSTS sans texte (« X a repartagé » — une ligne de la table Repost)
//  Or la page / (Server Component) ET l'API GET /api/posts ont BESOIN de la
//  même liste. Plutôt que de dupliquer la logique de fusion (elle est subtile,
//  voir la note sur la pagination ci-dessous), on l'EXTRAIT ici — exactement
//  la même démarche que serialisation-post.ts : une seule définition,
//  utilisée par tous.
//
//  USAGE :
//    // côté page serveur :
//    const { elements, total } = await chargerElementsFil({ utilisateur });
//    // côté API (le filtre vient de l'URL) :
//    const { elements, total } = await chargerElementsFil({
//      utilisateur, page, limite, filtre: "abonnements",
//    });
//
//  ⚠️ LE FILTRE « abonnements » :
//     - "tout"         → tout le monde (posts + reposts globaux)
//     - "abonnements"  → uniquement les posts ET reposts des gens que je suis
//                        (+ mes propres posts, comme sur X)
//     Le filtre exige un utilisateur connecté : sans connexion, on renvoie
//     la liste vide (la page / est de toute façon protégée par le middleware).
//
//  📐 LA PAGINATION D'UNE LISTE FUSIONNÉE (le point subtil) :
//     Chaque source (Post, Repost) est triée par date en BDD. Pour obtenir
//     les éléments [skip, skip+limite) de la liste FUSIONNÉE triée, on
//     demande les (skip + limite) premiers de CHAQUE source, on fusionne,
//     on trie, puis on découpe. Pourquoi c'est EXACT (pas approximatif) ?
//     Si un élément est dans le top N global, au plus N-1 éléments sont plus
//     récents que lui globalement — donc AU PLUS N-1 dans sa propre source :
//     il est forcément dans le top N de sa source. Aucun oubli possible.
// ============================================================================

import { db } from "@/lib/db";
import { INCLUDES_POST, serialiserPost } from "@/lib/serialisation-post";
import type { ElementFil, UtilisateurPublic } from "@/types";

// ----------------------------------------------------------------------------
//  Constantes — mêmes bornes que l'ancienne API (cohérence avec l'existant)
// ----------------------------------------------------------------------------
const LIMITE_MAX = 50;

// Les champs publics d'un utilisateur (JAMAIS motDePasse ni email réel —
// le type UtilisateurPublic exige un email, on met "" comme dans les posts)
const CHAMPS_PUBLICS = {
  id: true, pseudo: true, prenoms: true, nom: true,
  couleur: true, initiales: true, imageProfil: true, bio: true, createdAt: true,
} as const;

// ----------------------------------------------------------------------------
//  Sérialisation d'un utilisateur Prisma → UtilisateurPublic (Date → ISO)
// ----------------------------------------------------------------------------
function serialiserUtilisateur(u: {
  id: string; pseudo: string; prenoms: string; nom: string | null;
  couleur: string; initiales: string; imageProfil: string | null;
  bio: string | null; createdAt: Date;
}): UtilisateurPublic {
  return {
    id: u.id,
    email: "", // jamais exposé dans le fil
    pseudo: u.pseudo,
    prenoms: u.prenoms,
    nom: u.nom,
    imageProfil: u.imageProfil,
    couleur: u.couleur,
    initiales: u.initiales,
    bio: u.bio,
    createdAt: u.createdAt.toISOString(),
  };
}

// ----------------------------------------------------------------------------
//  chargerElementsFil — LA fonction du fil fusionné
// ----------------------------------------------------------------------------
export interface OptionsChargementFil {
  utilisateur: { id: string } | null; // l'utilisateur connecté (ou null)
  page?: number;    // 1 par défaut
  limite?: number;  // 20 par défaut, max 50
  filtre?: "tout" | "abonnements"; // "tout" par défaut
}

export interface ResultatChargementFil {
  elements: ElementFil[]; // la page demandée, la plus récente d'abord
  total: number;          // nombre total d'éléments (pour « Afficher plus »)
}

export async function chargerElementsFil(
  options: OptionsChargementFil
): Promise<ResultatChargementFil> {
  const { utilisateur } = options;
  const filtre = options.filtre ?? "tout";
  const page = Math.max(1, options.page ?? 1);
  const limite = Math.min(LIMITE_MAX, Math.max(1, options.limite ?? 20));
  const aSauter = (page - 1) * limite;

  // --- 1. Le filtre « abonnements » a besoin de la liste des gens suivis ---
  // (une seule requête : on ne sélectionne que la colonne cibleId)
  let idsSuivis: string[] = [];
  if (filtre === "abonnements") {
    if (!utilisateur) return { elements: [], total: 0 }; // non connecté → rien
    const lignes = await db.abonnement.findMany({
      where: { abonneId: utilisateur.id },
      select: { cibleId: true },
    });
    idsSuivis = lignes.map((l) => l.cibleId);
    // Mes propres posts/reposts apparaissent aussi dans « Abonnements »,
    // comme sur X : on ajoute donc mon id à la liste.
    idsSuivis.push(utilisateur.id);
  }

  // Les where par source selon le filtre
  const wherePosts = filtre === "abonnements" ? { auteurId: { in: idsSuivis } } : undefined;
  const whereReposts = filtre === "abonnements" ? { utilisateurId: { in: idsSuivis } } : undefined;

  // --- 2. Les deux sources en parallèle (voir la note 📐 sur la pagination) ---
  // On charge les (aSauter + limite) PREMIERS de chaque source (skip: 0),
  // puis on fusionnera/triera/découpera. Contrepartie : plus on pagine loin,
  // plus chaque source renvoie de lignes — parfaitement OK à l'échelle d'une
  // beta (et c'est le prix de l'exactitude, voir la note d'en-tête).
  // Repost : on embarque le post reposté (avec INCLUDES_POST) et le reposteur.
  const prendre = aSauter + limite;
  const [posts, reposts, totalPosts, totalReposts] = await Promise.all([
    db.post.findMany({
      where: wherePosts,
      orderBy: { createdAt: "desc" },
      take: prendre, // les N premiers (le découpe se fait après fusion)
      include: INCLUDES_POST,
    }),
    db.repost.findMany({
      where: whereReposts,
      orderBy: { createdAt: "desc" },
      take: prendre,
      include: {
        utilisateur: { select: CHAMPS_PUBLICS },
        post: { include: INCLUDES_POST },
      },
    }),
    db.post.count({ where: wherePosts }),
    db.repost.count({ where: whereReposts }),
  ]);

  // --- 3. Drapeaux « aimé / détesté / repartagé par moi » (anti-N+1) ---
  // Les posts concernés : ceux chargés directement ET ceux embarqués dans
  // les reposts — tous ont besoin de leurs drapeaux pour l'affichage.
  // ⚡(v2.13) — une 3e requête pour les « je n'aime pas » : même pattern
  // que les likes, table Desaime au lieu de Like.
  const tousLesPosts = [
    ...posts,
    ...reposts.map((r) => r.post),
  ];
  const idsPosts = tousLesPosts.map((p) => p.id);

  const [mesLikes, mesReposts, mesDesaimes] = utilisateur
    ? await Promise.all([
        db.like.findMany({
          where: { utilisateurId: utilisateur.id, postId: { in: idsPosts } },
          select: { postId: true },
        }),
        db.repost.findMany({
          where: { utilisateurId: utilisateur.id, postId: { in: idsPosts } },
          select: { postId: true },
        }),
        db.desaime.findMany({
          where: { utilisateurId: utilisateur.id, postId: { in: idsPosts } },
          select: { postId: true },
        }),
      ])
    : [[], [], []];

  const idsAimes = new Set(mesLikes.map((l) => l.postId));
  const idsRepartages = new Set(mesReposts.map((r) => r.postId));
  const idsDesaimes = new Set(mesDesaimes.map((d) => d.postId));

  const drapeauxPour = (postId: string) => ({
    aimeParMoi: idsAimes.has(postId),
    desaimeParMoi: idsDesaimes.has(postId),
    repartageParMoi: idsRepartages.has(postId),
  });

  // --- 4. Fusion en ElementFil, tri par date, découpe de la page ---
  const elements: ElementFil[] = [
    ...posts.map((p) => ({
      type: "post" as const,
      post: serialiserPost(p, drapeauxPour(p.id)),
      date: p.createdAt.toISOString(), // date de PUBLICATION
    })),
    ...reposts.map((r) => ({
      type: "repost" as const,
      post: serialiserPost(r.post, drapeauxPour(r.post.id)),
      reposteur: serialiserUtilisateur(r.utilisateur),
      date: r.createdAt.toISOString(), // date du REPOST (clé de tri)
    })),
  ];

  // Tri du plus récent au plus ancien, puis découpe de la page demandée
  elements.sort((a, b) => (a.date < b.date ? 1 : -1));
  const pageElements = elements.slice(aSauter, aSauter + limite);

  return {
    elements: pageElements,
    total: totalPosts + totalReposts,
  };
}
