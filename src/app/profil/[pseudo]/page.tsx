// ============================================================================
//  PAGE : /profil/[pseudo] — profil public d'un utilisateur
// ----------------------------------------------------------------------------
//  Étapes :
//   1. Récupère l'utilisateur courant (pour savoir si c'est MON profil)
//   2. Charge l'utilisateur ciblé + ses posts + compteurs depuis l'API
//   3. Affiche BandeauProfil + ContenuOngletProfil
//
//  ⚠️ Cette page est publique (accessible sans connexion) — voir proxy.ts
// ============================================================================

import { redirect } from "next/navigation";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { db } from "@/lib/db";
import { BarreHaute } from "@/components/layout/barre-haute";
import { PageProfilClient } from "@/components/profil/page-profil-client";
// ⚡(v2.4) — types PARTAGÉS (l'interface était recopiée ici en local)
import type { PostAvecAuteur, UtilisateurPublic, ProfilPublic } from "@/types";
// ⚡(v2.4) — sérialiseur partagé : compteurs + drapeaux + citation, comme
// partout ailleurs (l'ancienne version sérialisait à la main SANS compteurs
// → les likes/reposts s'affichaient à 0 sur les cartes du profil)
import { INCLUDES_POST, serialiserPost } from "@/lib/serialisation-post";
// ⚡(v2.8) — les nouveaux types des onglets « Commentaires » / « Reposts »
import type { CommentaireProfil, ElementFil } from "@/types";


export default async function PageProfil({
  params,
}: { params: Promise<{pseudo: string }>; }
) {
  //1. Récupérer le pseudo depuis l'URL (Next.js 16 : params est une Promise)
  const { pseudo } = await params;

  //2. Vérifier si l'utilisateur courant est connecté
  //    (la pag est publique, donc on ne redirige pas (vers page connexion) si non connecté)
  const utilisateurCourant = await obtenirUtilisateurCourant();

  //3. Charger le profil depuis la BDD
  //    (on duplique la logique de l'API car les Server Components peuvent
  //    accéder directement à la BDD sans passer par fetch)
  const utilisateurCible = await db.utilisateur.findUnique({
    where: {pseudo},
    select: {
      id: true, email: true, pseudo: true, prenoms: true, nom: true,
      imageProfil: true, couleur: true, initiales: true, bio: true, createdAt: true,
    },
  });

  if (!utilisateurCible) {
    // Utilisateur introuvable → on pourrait afficher une page 404 personnalisée
    // Pour l'instant : redirect vers le feed
    redirect("/");
  }

  //4. Charger les posts de l'utilisateur — avec l'include STANDARD partagé
  //   (compteurs likes/commentaires/reposts + citation) et les drapeaux
  //   « aimé / repartagé par moi » si quelqu'un est connecté.
  const posts = await db.post.findMany({
    where: { auteurId: utilisateurCible.id },
    orderBy: { createdAt: "desc" },
    take: 20,
    include: INCLUDES_POST,
  });

  // ⚡(v2.8) — ONGLET « COMMENTAIRES » : les commentaires ÉCRITS par cet
  // utilisateur (quel que soit le post commenté). On n'embarque du post
  // parent que le nécessaire pour le lien « En réponse à @x : « extrait » »
  // (un select léger — pas besoin des compteurs du post parent ici).
  const commentaires = await db.commentaire.findMany({
    where: { auteurId: utilisateurCible.id },
    orderBy: { createdAt: "desc" },
    take: 20,
    include: {
      post: {
        select: { id: true, contenu: true, auteur: { select: { pseudo: true } } },
      },
    },
  });

  // ⚡(v2.8) — ONGLET « REPOSTS » : les repartages SANS texte de cet
  // utilisateur. On les met DIRECTEMENT au format ElementFil (le type du
  // fil fusionné) → l'affichage réutilisera ElementFilCarte, le composant
  // du feed : zéro nouveau rendu à écrire.
  // (Les reposts AVEC texte = citations = des posts normaux → ils sont
  //  déjà dans l'onglet « Publications ». Même règle que X.)
  const reposts = await db.repost.findMany({
    where: { utilisateurId: utilisateurCible.id },
    orderBy: { createdAt: "desc" },
    take: 20,
    include: { post: { include: INCLUDES_POST } },
  });

  // ⚡(v2.9) — ONGLET « AIMÉS » (exo 10, implémenté pour la version en
  // ligne) : les posts aimés PAR LE PROFIL VISITÉ (c'est son `utilisateurId`
  // dans le where, PAS celui du visiteur connecté — piège de l'exo 10).
  // On part de la table Like et on embarque le post complet avec
  // l'include STANDARD (compteurs + citation) → rendu en CartePost,
  // exactement comme l'onglet « Publications ».
  // ⚠️ Le modèle Like n'a PAS de date (pas de colonne createdAt) → impossible
  // de trier « du plus récemment aimé au plus vieux ». Astuce de l'exo 10 :
  // on trie en JavaScript après chargement, sur la date du POST — le post
  // le plus récemment publié apparaît en premier.
  const likes = await db.like.findMany({
    where: { utilisateurId: utilisateurCible.id },
    take: 20,
    include: { post: { include: INCLUDES_POST } },
  });
  const postsAimes = likes
    .map((l) => l.post)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  //4bis. Drapeaux de l'utilisateur connecté (2 requêtes groupées — anti-N+1,
  //      même pattern que la page / et l'API /api/posts).
  //      ⚡(v2.8) : les drapeaux couvrent aussi les posts REPOSTÉS par le
  //      profil (les cartes du futur onglet « Reposts » en ont besoin
  //      aussi — ce ne sont pas les mêmes posts que les siens !)
  //      ⚡(v2.9) : …et les posts AIMÉS par le profil (même raisonnement :
  //      si JE visite le profil de quelqu'un d'autre, ses likes ne sont pas
  //      LES miens — le cœur de chaque carte doit refléter MON état à moi).
  //      ⚡(v2.13) : …et les « je n'aime pas » (même 3e requête, table Desaime).
  const idsPosts = [
    ...posts.map((p) => p.id),
    ...reposts.map((r) => r.post.id),
    ...postsAimes.map((p) => p.id), // ⚡(v2.9)
  ];
  const [mesLikes, mesReposts, mesDesaimes] = utilisateurCourant
    ? await Promise.all([
        db.like.findMany({
          where: { utilisateurId: utilisateurCourant.id, postId: { in: idsPosts } },
          select: { postId: true },
        }),
        db.repost.findMany({
          where: { utilisateurId: utilisateurCourant.id, postId: { in: idsPosts } },
          select: { postId: true },
        }),
        db.desaime.findMany({
          where: { utilisateurId: utilisateurCourant.id, postId: { in: idsPosts } },
          select: { postId: true },
        }),
      ])
    : [[], [], []];
  const idsAimes = new Set(mesLikes.map((l) => l.postId));
  const idsRepartages = new Set(mesReposts.map((r) => r.postId));
  const idsDesaimes = new Set(mesDesaimes.map((d) => d.postId));

  // ⚡(v2.2 rétabli en v2.4) — les VRAIS compteurs d'abonnés/abonnements
  // (l'ancienne version laissait 0 en dur avec un « A faire ») + l'état du
  // suivi pour le bouton « Suivre ». Promise.all → les 3 count en parallèle :
  //   nbAbonnes     → ceux qui le suivent   (où il est la CIBLE)
  //   nbAbonnements → ceux qu'il suit       (où il est l'ABONNE)
  //   (nbVues a disparu en v2.13 : le total des vues n'est plus affiché sur
  //    le profil — les vues restent visibles post par post. L'aggregate
  //    _sum a donc été retiré : une requête de moins à chaque profil.)
  const [nbPosts, nbAbonnes, nbAbonnements] = await Promise.all([
    db.post.count({ where: { auteurId: utilisateurCible.id } }),
    db.abonnement.count({ where: { cibleId: utilisateurCible.id } }),
    db.abonnement.count({ where: { abonneId: utilisateurCible.id } }),
  ]);

  // ⚡(v2.2 rétabli) — suis-je abonné à ce profil ?
  //   null = visiteur non connecté ; sur MON propre profil → true par
  //   convention (le bouton « Suivre » n'y est de toute façon pas affiché)
  let abonneParMoi: boolean | null = null;
  if (utilisateurCourant) {
    if (utilisateurCourant.id === utilisateurCible.id) {
      abonneParMoi = true;
    } else {
      const abonnementExistant = await db.abonnement.findUnique({
        where: {
          abonneId_cibleId: {
            abonneId: utilisateurCourant.id,
            cibleId: utilisateurCible.id,
          },
        },
        select: { abonneId: true },
      });
      abonneParMoi = Boolean(abonnementExistant);
    }
  }

  //5. Sérialisation
  const utilisateurPublic: UtilisateurPublic = {
    id: utilisateurCible.id, email: utilisateurCible.email, pseudo: utilisateurCible.pseudo,
    prenoms: utilisateurCible.prenoms, nom: utilisateurCible.nom,
    imageProfil: utilisateurCible.imageProfil, couleur: utilisateurCible.couleur,
    initiales: utilisateurCible.initiales, bio: utilisateurCible.bio,
    createdAt: utilisateurCible.createdAt.toISOString(),
  };

  const postsSerialises: PostAvecAuteur[] = posts.map((p) =>
    serialiserPost(p, {
      aimeParMoi: idsAimes.has(p.id),
      desaimeParMoi: idsDesaimes.has(p.id),
      repartageParMoi: idsRepartages.has(p.id),
    })
  );

  // ⚡(v2.8) — Sérialisation des ONGLETS « Commentaires » et « Reposts ».
  // Pour les commentaires : l'auteur, c'est le profil visité (tous ses
  // commentaires sont de lui par définition) → on réutilise
  // utilisateurPublic, pas besoin de le re-sérialiser 20 fois.
  const commentairesProfil: CommentaireProfil[] = commentaires.map((c) => ({
    id: c.id,
    contenu: c.contenu,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
    auteur: utilisateurPublic,
    repondAId: c.repondAId,
    repondAAuteurPseudo: null, // pas affiché dans cet onglet (on montre le post parent)
    post: {
      id: c.post.id,
      contenu: c.post.contenu,
      auteurPseudo: c.post.auteur.pseudo,
    },
  }));

  // Pour les reposts : le format ElementFil (type « repost ») — le
  // reposteur est le profil visité, la date de tri est la date du REPOST.
  const repostsElements: ElementFil[] = reposts.map((r) => ({
    type: "repost",
    post: serialiserPost(r.post, {
      aimeParMoi: idsAimes.has(r.post.id),
      desaimeParMoi: idsDesaimes.has(r.post.id),
      repartageParMoi: idsRepartages.has(r.post.id),
    }),
    reposteur: utilisateurPublic,
    date: r.createdAt.toISOString(),
  }));

  // ⚡(v2.9) — Sérialisation de l'onglet « Aimés » : des posts NORMAUX,
  // sérialisés comme ceux de l'onglet « Publications » (compteurs +
  // drapeaux « aimé / repartagé par moi »). Le rendu est un simple CartePost.
  const aimesSerialises: PostAvecAuteur[] = postsAimes.map((p) =>
    serialiserPost(p, {
      aimeParMoi: idsAimes.has(p.id),
      desaimeParMoi: idsDesaimes.has(p.id),
      repartageParMoi: idsRepartages.has(p.id),
    })
  );

  const profil: ProfilPublic = {
    utilisateur: utilisateurPublic,
    posts: postsSerialises,
    compteurs: {
      nbPosts,
      nbAbonnes,     // ⚡(v2.2 rétabli) — vrais compteurs
      nbAbonnements, // ⚡(v2.2 rétabli)
      // (nbVues retiré en v2.13 — plus affiché sur le profil)
    },
    abonneParMoi, // ⚡(v2.2 rétabli) — pour le bouton « Suivre » du bandeau
    // ⚡(v2.8) — les données des onglets « Commentaires » / « Reposts »
    commentaires: commentairesProfil,
    reposts: repostsElements,
    aimes: aimesSerialises, // ⚡(v2.9) — les posts aimés (onglet « Aimés »)
  };

  //6. Est-ce MON profil ?
  const estMonProfil = utilisateurCourant?.id === utilisateurCible.id;

  //7. Si non connecté → pas de BarreHaute (page publique)
  //    Si connecté → BarreHaute normale
  if (!utilisateurCourant) {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
          <PageProfilClient
            profil={profil}
            estMonProfil={estMonProfil}
            utilisateurConnecte={null}
          />
        </main>
      </div>
    );
  }

  // Utilisateur courant sérialisé (pour la BarreHaute)
  const utilisateurCourantPublic: UtilisateurPublic = {
    id: utilisateurCourant.id, email: utilisateurCourant.email, pseudo: utilisateurCourant.pseudo,
    prenoms: utilisateurCourant.prenoms, nom: utilisateurCourant.nom,
    imageProfil: utilisateurCourant.imageProfil, couleur: utilisateurCourant.couleur,
    initiales: utilisateurCourant.initiales, bio: utilisateurCourant.bio,
    createdAt: utilisateurCourant.createdAt.toISOString(),
  };

  return (
    <div className="min-h-screen bg-background">
      <BarreHaute utilisateur={utilisateurCourantPublic} />
      <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
        <PageProfilClient
          profil={profil}
          estMonProfil={estMonProfil}
          utilisateurConnecte={utilisateurCourantPublic}
        />
      </main>
    </div>
  );

}