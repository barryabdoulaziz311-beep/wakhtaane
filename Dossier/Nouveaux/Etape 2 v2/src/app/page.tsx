// ============================================================================
//  PAGE : / (feed principal — page d'accueil, protégée par proxy)
// ----------------------------------------------------------------------------
//  Changements vs version précédente :
//   - Utilise LayoutFeed (wrapper client) au lieu de render directement
//     BarreHaute + Feed
//   - Pourquoi : LayoutFeed gère l'état du modal de publication, qui doit être
//     partagé entre la BarreHaute (bouton +) et la BarreLaterale (bouton Publier)
// ============================================================================

import { redirect } from "next/navigation";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { db } from "@/lib/db";
import { LayoutFeed } from "@/components/layout/layout-feed";
import type { PostAvecAuteur } from "@/types";

export default async function PageFeed() {
  const utilisateur = await obtenirUtilisateurCourant();
  if (!utilisateur) redirect("/connexion");

  // Chargement des posts initiaux depuis la BDD
  const posts = await db.post.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
    include: {
      auteur: { select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true } },
      medias: { orderBy: { ordre: "asc" } },
    },
  });

  const total = await db.post.count();

  // Sérialisation (Date → ISO string pour JSON)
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
    medias: p.medias.map((m) => ({ id: m.id, url: m.url, ordre: m.ordre, largeur: m.largeur, hauteur: m.hauteur })),
  }));

  const utilisateurPublic = {
    id: utilisateur.id, email: utilisateur.email, pseudo: utilisateur.pseudo,
    prenoms: utilisateur.prenoms, nom: utilisateur.nom, imageProfil: utilisateur.imageProfil,
    couleur: utilisateur.couleur, initiales: utilisateur.initiales, bio: utilisateur.bio,
    createdAt: utilisateur.createdAt.toISOString(),
  };

  // On passe tout au LayoutFeed (client component) qui gère le modal + le layout
  return <LayoutFeed utilisateur={utilisateurPublic} postsInitiaux={postsSerialises} totalInit={total} />;
}
