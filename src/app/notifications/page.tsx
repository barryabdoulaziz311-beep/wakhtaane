// ============================================================================
//  ⚡(v2.13) PAGE : /notifications — tes notifications, la liste complète
// ----------------------------------------------------------------------------
//  Page PROTÉGÉE (le middleware redirige vers /connexion si déconnecté —
//  voir src/proxy.ts, ROUTES_PROTEGEES).
//
//  Structure identique à la page /post/[id] : un Server Component léger qui
//  vérifie la connexion et rend la BarreHaute, et le CONTENU est un Client
//  Component (ListeNotifications) qui fetch l'API — les données doivent
//  arriver FRAÎCHES à chaque visite, pas être figées dans le HTML serveur.
// ============================================================================

import { redirect } from "next/navigation";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { BarreHaute } from "@/components/layout/barre-haute";
import { ListeNotifications } from "@/components/notifications/liste-notifications";
import type { UtilisateurPublic } from "@/types";

export default async function PageNotifications() {
  // 1. Connecté ? (le middleware a normalement déjà filtré, mais une page
  //    protégée se protège ELLE-MÊME aussi — défense en profondeur)
  const utilisateurCourant = await obtenirUtilisateurCourant();
  if (!utilisateurCourant) {
    redirect("/connexion");
  }

  // 2. Sérialisation (le même mapping que partout — un jour, lui aussi,
  //    il vivra dans un helper partagé serialiser-utilisateur.ts !)
  const utilisateurCourantPublic: UtilisateurPublic = {
    id: utilisateurCourant.id,
    email: utilisateurCourant.email,
    pseudo: utilisateurCourant.pseudo,
    prenoms: utilisateurCourant.prenoms,
    nom: utilisateurCourant.nom,
    imageProfil: utilisateurCourant.imageProfil,
    couleur: utilisateurCourant.couleur,
    initiales: utilisateurCourant.initiales,
    bio: utilisateurCourant.bio,
    createdAt: utilisateurCourant.createdAt.toISOString(),
  };

  return (
    <div className="min-h-screen bg-background">
      <BarreHaute utilisateur={utilisateurCourantPublic} />
      <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
        {/* En-tête de page (le même style que « Publication » de la page détail) */}
        <div className="sticky top-14 z-10 bg-background/80 backdrop-blur border-b border-border px-4 py-3">
          <h1 className="font-bold text-lg">Notifications</h1>
        </div>
        <ListeNotifications />
      </main>
    </div>
  );
}
