// ============================================================================
//  COMPOSANT : LayoutFeed — wrapper client qui orchestre toute la page feed
// ----------------------------------------------------------------------------
//  Pourquoi ce wrapper existe :
//  - La page / (page.tsx) est un Server Component (elle charge le fil depuis la BDD)
//  - Mais on a besoin d'état client pour le composeur (ouvert/fermé)
//  - Et la BarreHaute ET la BarreLaterale doivent pouvoir ouvrir le composeur
//
//  Solution : LayoutFeed est un Client Component qui :
//   1. Reçoit les données du serveur (utilisateur + éléments du fil) en props
//   2. Gère l'état du composeur (composeurOuvert)
//   3. Passe le callback onOuvrirComposeur à BarreHaute et BarreLaterale
//   4. Affiche le FenetrePost (le composeur de publication)
//
//  ⚠️ On PEUT passer une fonction d'un Client Component à un autre Client Component
//     (l'erreur "Event handlers cannot be passed to Client Component props"
//      arrive seulement quand on passe une fonction d'un SERVER Component)
//
//  🛠 BUGS CORRIGÉS (v2.4) :
//   1) Erreur de syntaxe : la déclaration d'état avait perdu son crochet
//      ouvrant (`const odalOuvert, setModalOuvert] = useState(false)`) —
//      le projet ne compilait plus.
//   2) Le bouton « + » ouvrait l'état `modalOuvert` alors que le composeur
//      était branché sur `fenetreOuverte` : deux états déconnectés, le clic
//      ne faisait RIEN. Un SEUL état désormais : composeurOuvert.
//   3) Le doublon composeur-modal.tsx (ancienne copie inline, cassée par un
//      `const edias` mal copié) a été supprimé — FenetrePost est LE composeur
//      (celui qui partage le hook useUploadImages avec le composeur de
//      citation, voir menu-repost.tsx).
// ============================================================================

"use client";

import { useState } from "react";
import { BarreHaute } from "@/components/layout/barre-haute";
import { BarreLaterale } from "@/components/layout/barre-laterale";
import { Feed } from "@/components/posts/feed";
import { FenetrePost } from "@/components/posts/fenetre-post";
import type { ElementFil, UtilisateurPublic } from "@/types";

interface LayoutFeedProps {
  utilisateur: UtilisateurPublic;
  // ⚡(v2.4) — le fil fusionné (posts + reposts), voir src/lib/elements-fil.ts
  elementsInitiaux: ElementFil[];
  totalInit: number;
}

export function LayoutFeed({ utilisateur, elementsInitiaux, totalInit }: LayoutFeedProps) {
  // État du composeur de publication — UN seul état pour TOUTE la page
  const [composeurOuvert, setComposeurOuvert] = useState(false);

  return (
    <div className="mx-auto min-h-screen bg-background">
      {/* Barre haute — le bouton « + » OUVRE le composeur (true !) */}
      <BarreHaute utilisateur={utilisateur} onOuvrirModal={() => setComposeurOuvert(true)} />

      {/* Layout 2 colonnes : feed (gauche) + sidebar (droite, desktop only) */}
      <div className="mx-auto max-w-5xl flex">
        {/* Feed principal (prend l'espace restant) */}
        <main className="flex-1 min-w-0 border-x border-border min-h-screen">
          <Feed
            utilisateur={utilisateur}
            elementsInitiaux={elementsInitiaux}
            totalInit={totalInit}
          />
        </main>

        {/* Sidebar droite (desktop only) — même callback : le bouton
            « Publier » de la sidebar ouvre le même composeur */}
        <BarreLaterale onOuvrirModal={() => setComposeurOuvert(true)} />
      </div>

      {/* Le composeur de publication (controlled component) */}
      <FenetrePost
        utilisateur={utilisateur}
        ouvert={composeurOuvert}
        onFermer={() => setComposeurOuvert(false)}
      />
    </div>
  );
}
