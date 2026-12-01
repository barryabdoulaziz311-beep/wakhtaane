// ============================================================================
//  PAGE : / (feed principal — page d'accueil)
// ----------------------------------------------------------------------------
//  C'est la page principale de l'app, protégée par le middleware.
//
//  Étapes :
//   1. Récupère l'utilisateur courant (depuis le cookie JWT)
//   2. Récupère les posts initiaux depuis la BDD (Server Component)
//   3. Affiche la BarreHaute + le Feed
//
//  Avantage du Server Component : on charge les données AVANT d'envoyer
//  le HTML au navigateur → pas de loading spinner initial.
// ============================================================================

import { redirect } from "next/navigation";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { db } from "@/lib/db";
import { BarreHaute } from "@/components/layout/barre-haute";
import { Feed } from "@/components/posts/feed";
import type { PostAvecAuteur } from "@/types";
import { LayoutFeed } from "@/components/layout/layout-feed";


export default async function PageFeed() {
  //1. Qui est connecté ? (lecture du cookie JWT)
  const utilisateur = await obtenirUtilisateurCourant();
  //Sécurité : si pas connecté, on redirige (le middleware devrait déjà
  // l'avoir fait, mais on vérifie quand même côté serveur)
  if (!utilisateur) {
    redirect("/connexion");
  }

  //2. Chargement des posts initiaux depuis la BDD (on charge les posts par lots pas TOUS D'UN COUP)
  const posts = await db.post.findMany({
    orderBy: { createdAt: "desc" },
    take: 20, // On charge les 20 premiers lots de posts
    include: {

      auteur: {
        select: {
          id: true,
          pseudo: true,
          prenoms: true,
          nom: true,
          couleur: true,
          initiales: true,
          imageProfil: true,
        },
      },
      medias: { orderBy: { ordre: "asc" } },
    },
  });

  const total = await db.post.count();

  //3. Sérialisation (Dates -> ISO strings pour passer au Client Component)
  const postsSerialises: PostAvecAuteur[] = posts.map((p) => ({
    id: p.id,
    contenu: p.contenu,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
    auteur: {
      id: p.auteur.id,
      email: "",
      pseudo: p.auteur.pseudo,
      prenoms: p.auteur.prenoms,
      nom: p.auteur.nom,
      imageProfil: p.auteur.imageProfil,
      couleur: p.auteur.couleur,
      initiales: p.auteur.initiales,
      bio: null,
      createdAt: p.createdAt.toISOString(),
    },
    medias: p.medias.map((m) => ({
      id: m.id,
      url: m.url,
      ordre: m.ordre,
      largeur: m.largeur,
      hauteur: m.hauteur,
    })),
  }));

  // Utilisateur public (sans mot de passe)
  const utilisateurPublic = {
    id: utilisateur.id,
    email: utilisateur.email,
    pseudo: utilisateur.pseudo,
    prenoms: utilisateur.prenoms,
    nom: utilisateur.nom,
    imageProfil: utilisateur.imageProfil,
    couleur: utilisateur.couleur,
    initiales: utilisateur.initiales,
    bio: utilisateur.bio,
    createdAt: utilisateur.createdAt.toISOString(),
  };

  /*
  return (
    <div className="min-h-screen bg-background">
      
      <BarreHaute utilisateur={utilisateurPublic} />
      <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
        <Feed
          utilisateur={utilisateurPublic}
          postInitiaux={postsSerialises}
          totalInit={total}
        />
      </main>
    </div>
  );
  */

  return <LayoutFeed 
    utilisateur={utilisateurPublic} 
    postsInitiaux={postsSerialises} 
    totalInit={total} 
  />;

}