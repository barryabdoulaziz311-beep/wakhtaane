// ============================================================================
//  PAGE : / (feed principal — page d'accueil)
// ----------------------------------------------------------------------------
//  C'est la page principale de l'app, protégée par le middleware.
//
//  Étapes :
//   1. Récupère l'utilisateur courant (depuis le cookie JWT)
//   2. Charge le FIL FUSIONNÉ (posts + reposts) via chargerElementsFil
//   3. Affiche le LayoutFeed (BarreHaute + Feed + FenetrePost + BarreLaterale)
//
//  ⚡(v2.4) — la page utilise désormais le CHARGEUR PARTAGÉ du fil fusionné
//      (src/lib/elements-fil.ts) : même logique que GET /api/posts. Les
//      reposts sans texte apparaissent enfin dans le fil (« X a repartagé »).
//
//  🛠 NETTOYAGE (v2.4) : l'ancienne version conservait un gros bloc commenté
//      (l'implémentation d'avant, avec des imports morts vers les fichiers
//      *1.tsx supprimés). On repart d'un fichier propre : l'historique vit
//      dans le CHANGELOG, pas dans des commentaires morts.
// ============================================================================

import { redirect } from "next/navigation";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { chargerElementsFil } from "@/lib/elements-fil";
import { LayoutFeed } from "@/components/layout/layout-feed";

export default async function PageFeed() {
  // 1. Qui est connecté ? (lecture du cookie JWT)
  const utilisateur = await obtenirUtilisateurCourant();
  // Sécurité : si pas connecté, on redirige (le middleware devrait déjà
  // l'avoir fait, mais on vérifie quand même côté serveur)
  if (!utilisateur) {
    redirect("/connexion");
  }

  // 2. Chargement du fil fusionné (posts + reposts), 20 premiers éléments.
  //    chargerElementsFil gère TOUT : fusion, tri par date, compteurs et
  //    drapeaux « aimé / repartagé par moi » (2 requêtes groupées, pas de N+1).
  const { elements, total } = await chargerElementsFil({ utilisateur, limite: 20 });

  // 3. Utilisateur public (sans mot de passe) pour les composants clients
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

  return (
    <LayoutFeed
      utilisateur={utilisateurPublic}
      elementsInitiaux={elements}
      totalInit={total}
    />
  );
}
