// ============================================================================
//  ⚡(v2.13) PAGE : /profil/[pseudo]/abonnes — qui suit ce profil ?
// ----------------------------------------------------------------------------
//  Solution de l'ancien exo 11 : les compteurs « X abonnés » du profil sont
//  devenus cliquables et mènent ICI. C'est la même page que
//  /profil/[pseudo]/abonnements (le composant ListeUtilisateurs est PARTAGÉ
//  — seule la valeur de `liste` change, et le titre).
//
//  Page publique (le profil est public, ses listes aussi — comme sur X).
// ============================================================================

import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { BarreHaute } from "@/components/layout/barre-haute";
import { ListeUtilisateurs } from "@/components/profil/liste-utilisateurs";
import type { UtilisateurPublic } from "@/types";

export default async function PageAbonnes({
  params,
}: {
  params: Promise<{ pseudo: string }>;
}) {
  const { pseudo } = await params;

  // 1. Le profil existe ? (sinon 404, plus propre qu'une redirect)
  const utilisateurCible = await db.utilisateur.findUnique({
    where: { pseudo },
    select: { id: true, pseudo: true },
  });
  if (!utilisateurCible) {
    notFound();
  }

  // 2. Connecté ? → BarreHaute (page publique : visiteur = sans barre)
  const utilisateurCourant = await obtenirUtilisateurCourant();

  const contenu = (
    <>
      <div className="sticky top-14 z-10 bg-background/80 backdrop-blur border-b border-border px-4 py-3">
        <h1 className="font-bold text-lg truncate">
          Abonnés de @{utilisateurCible.pseudo}
        </h1>
      </div>
      <ListeUtilisateurs pseudo={pseudo} liste="abonnes" />
    </>
  );

  if (!utilisateurCourant) {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
          {contenu}
        </main>
      </div>
    );
  }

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
        {contenu}
      </main>
    </div>
  );
}
