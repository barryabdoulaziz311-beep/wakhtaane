// ============================================================================
//  ⚡(v2.13) PAGE : /profil/[pseudo]/abonnements — qui ce profil suit-il ?
// ----------------------------------------------------------------------------
//  La copie conforme de /profil/[pseudo]/abonnes — seule la valeur `liste`
//  et le titre changent (le composant ListeUtilisateurs fait tout le reste).
//  Deux routes plutôt qu'une seule avec un paramètre ? Plus lisible dans
//  l'URL (/profil/awa/abonnements ≠ /profil/awa/abonnes), et chaque page
//  reste un fichier minuscule.
// ============================================================================

import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { BarreHaute } from "@/components/layout/barre-haute";
import { ListeUtilisateurs } from "@/components/profil/liste-utilisateurs";
import type { UtilisateurPublic } from "@/types";

export default async function PageAbonnements({
  params,
}: {
  params: Promise<{ pseudo: string }>;
}) {
  const { pseudo } = await params;

  const utilisateurCible = await db.utilisateur.findUnique({
    where: { pseudo },
    select: { id: true, pseudo: true },
  });
  if (!utilisateurCible) {
    notFound();
  }

  const utilisateurCourant = await obtenirUtilisateurCourant();

  const contenu = (
    <>
      <div className="sticky top-14 z-10 bg-background/80 backdrop-blur border-b border-border px-4 py-3">
        <h1 className="font-bold text-lg truncate">
          Abonnements de @{utilisateurCible.pseudo}
        </h1>
      </div>
      <ListeUtilisateurs pseudo={pseudo} liste="abonnements" />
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
