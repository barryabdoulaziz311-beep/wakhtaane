// ============================================================================
//  COMPOSANT : PageProfilClient — wrapper client pour la page profil
// ----------------------------------------------------------------------------
//  Pourquoi ce wrapper ?
//  - La page /profil/[pseudo] est un Server Component (charge les données depuis la BDD)
//  - Mais on a besoin d'état client pour l'onglet actif (useState)
//  - Donc on délègue l'interactivité à ce composant client
// ============================================================================

"use client";

import { useState } from "react";
import { BandeauProfil, type CleOnglet } from "@/components/profil/bandeau-profil";
import { ContenuOngletProfil } from "@/components/profil/contenu-onglet-profil";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

interface ProfilPublic {
  utilisateur: UtilisateurPublic;
  posts: PostAvecAuteur[];
  compteurs: { nbPosts: number; nbAbonnes: number; nbAbonnements: number };
}

interface PageProfilClientProps {
  profil: ProfilPublic;
  estMonProfil: boolean;
  // utilisateurConnecte est gardé pour plus tard (bouton Suivre doit savoir
  // si je suis déjà abonné). Pour l'instant on ne l'utilise pas → préfixé avec _
  // pour dire à ESLint qu'on sait qu'il n'est pas utilisé intentionnellement.
  utilisateurConnecte: UtilisateurPublic | null;
}

export function PageProfilClient({
  profil,
  estMonProfil,
  utilisateurConnecte: _utilisateurConnecte,
}: PageProfilClientProps) {
  // État : onglet actif (par défaut : "posts")
  const [ongletActif, setOngletActif] = useState<CleOnglet>("posts");

  return (
    <div>
      <BandeauProfil
        utilisateur={profil.utilisateur}
        compteurs={profil.compteurs}
        estMonProfil={estMonProfil}
        ongletActif={ongletActif}
        onChangerOnglet={setOngletActif}
      />

      <ContenuOngletProfil
        ongletActif={ongletActif}
        posts={profil.posts}
      />
    </div>
  );
}
