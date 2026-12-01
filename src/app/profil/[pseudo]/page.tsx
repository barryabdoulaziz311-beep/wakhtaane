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

  //4bis. Drapeaux de l'utilisateur connecté (2 requêtes groupées — anti-N+1,
  //      même pattern que la page / et l'API /api/posts)
  const idsPosts = posts.map((p) => p.id);
  const [mesLikes, mesReposts] = utilisateurCourant
    ? await Promise.all([
        db.like.findMany({
          where: { utilisateurId: utilisateurCourant.id, postId: { in: idsPosts } },
          select: { postId: true },
        }),
        db.repost.findMany({
          where: { utilisateurId: utilisateurCourant.id, postId: { in: idsPosts } },
          select: { postId: true },
        }),
      ])
    : [[], []];
  const idsAimes = new Set(mesLikes.map((l) => l.postId));
  const idsRepartages = new Set(mesReposts.map((r) => r.postId));

  // ⚡(v2.2 rétabli en v2.4) — les VRAIS compteurs d'abonnés/abonnements
  // (l'ancienne version laissait 0 en dur avec un « A faire ») + l'état du
  // suivi pour le bouton « Suivre ». Promise.all → les 2 count en parallèle :
  //   nbAbonnes     → ceux qui le suivent   (où il est la CIBLE)
  //   nbAbonnements → ceux qu'il suit       (où il est l'ABONNE)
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
    },
    abonneParMoi, // ⚡(v2.2 rétabli) — pour le bouton « Suivre » du bandeau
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