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
import { BandeauProfil, type CleOnglet } from "@/components/profil/bandeau-profil";
import { ContenuOngletProfil } from "@/components/profil/contenu-onglet-profil";
import { PageProfilClient } from "@/components/profil/page-profil-client";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

// Type de la réponse de l'API (recopié ici car on l'utilise pour typer les props)
interface ProfilPublic {
  utilisateur: UtilisateurPublic;
  posts: PostAvecAuteur[];
  compteurs: { nbPosts: number; nbAbonnes: number; nbAbonnements: number };
}

export default async function PageProfil({
  params,
}: {
  params: Promise<{ pseudo: string }>;
}) {
  // 1. Récupérer le pseudo depuis l'URL (Next.js 16 : params est une Promise)
  const { pseudo } = await params;

  // 2. Vérifier si l'utilisateur courant est connecté
  //    (la page est publique, donc on ne redirige pas si non connecté)
  const utilisateurCourant = await obtenirUtilisateurCourant();

  // 3. Charger le profil depuis la BDD
  //    (on duplique la logique de l'API car les Server Components peuvent
  //     accéder directement à la BDD sans passer par fetch)
  const utilisateurCible = await db.utilisateur.findUnique({
    where: { pseudo },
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

  // 4. Charger les posts de l'utilisateur
  const posts = await db.post.findMany({
    where: { auteurId: utilisateurCible.id },
    orderBy: { createdAt: "desc" },
    take: 20,
    include: {
      auteur: {
        select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true },
      },
      medias: { orderBy: { ordre: "asc" } },
    },
  });

  const nbPosts = await db.post.count({ where: { auteurId: utilisateurCible.id } });

  // 5. Sérialisation
  const utilisateurPublic: UtilisateurPublic = {
    id: utilisateurCible.id, email: utilisateurCible.email, pseudo: utilisateurCible.pseudo,
    prenoms: utilisateurCible.prenoms, nom: utilisateurCible.nom,
    imageProfil: utilisateurCible.imageProfil, couleur: utilisateurCible.couleur,
    initiales: utilisateurCible.initiales, bio: utilisateurCible.bio,
    createdAt: utilisateurCible.createdAt.toISOString(),
  };

  const postsSerialises: PostAvecAuteur[] = posts.map((p) => ({
    id: p.id,
    contenu: p.contenu,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
    auteur: {
      id: p.auteur.id, email: "", pseudo: p.auteur.pseudo, prenoms: p.auteur.prenoms,
      nom: p.auteur.nom, imageProfil: p.auteur.imageProfil, couleur: p.auteur.couleur,
      initiales: p.auteur.initiales, bio: null, createdAt: p.createdAt.toISOString(),
    },
    medias: p.medias.map((m) => ({
      id: m.id, url: m.url, ordre: m.ordre, largeur: m.largeur, hauteur: m.hauteur,
    })),
  }));

  const profil: ProfilPublic = {
    utilisateur: utilisateurPublic,
    posts: postsSerialises,
    compteurs: {
      nbPosts,
      nbAbonnes: 0,     // TODO étape follow
      nbAbonnements: 0, // TODO étape follow
    },
  };

  // 6. Est-ce MON profil ?
  const estMonProfil = utilisateurCourant?.id === utilisateurCible.id;

  // 7. Si non connecté → pas de BarreHaute (page publique)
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
