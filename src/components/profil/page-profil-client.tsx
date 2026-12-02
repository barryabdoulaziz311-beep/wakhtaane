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
// ⚡(v2.4) — le type PARTAGÉ (l'interface était recopiée ici en local)
import type { ProfilPublic, UtilisateurPublic } from "@/types";

interface PageProfilClientProps {
  profil: ProfilPublic;
  estMonProfil: boolean;
  // Utilisateur connecté (null si visiteur) — transmis jusqu'aux CartePost
  // pour le menu « ... » (l'utilisateur connecté peut supprimer SES posts).
  utilisateurConnecte: UtilisateurPublic | null;
}


export function PageProfilClient({ profil, estMonProfil, utilisateurConnecte }: PageProfilClientProps) {
  // Etat : onglet actif (par défaut : "posts")
  const [ongletActif, setOngletActif] = useState<CleOnglet>("posts");

  return (

    <div>
      <BandeauProfil
        utilisateur={profil.utilisateur}
        compteurs={profil.compteurs}
        estMonProfil={estMonProfil}
        abonneParMoi={profil.abonneParMoi} // ⚡(v2.2 rétabli) — état du suivi pour le bouton « Suivre »
        ongletActif={ongletActif}
        onChangerOnglet={setOngletActif}
      />

      {/* En bas on affiche le CONTENU DES ONGLETS / selon l'onglet ACTIF */}
      {/* ⚡(v2.8) — on transmet aussi les données des onglets Commentaires
          et Reposts (chargées par la page serveur avec tout le reste).
          ⚡(v2.9) — …et l'onglet Aimés (profil.aimes ?? [] : la prop est
          optionnelle côté type, mais la PAGE profil la remplit toujours). */}
      <ContenuOngletProfil
        ongletActif={ongletActif}
        posts={profil.posts}
        commentaires={profil.commentaires ?? []}
        reposts={profil.reposts ?? []}
        aimes={profil.aimes ?? []}
        utilisateurConnecte={utilisateurConnecte}
      />
    </div>

  );
}