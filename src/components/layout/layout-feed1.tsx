// ============================================================================
//  COMPOSANT : LayoutFeed — wrapper client qui orchestre toute la page feed
// ----------------------------------------------------------------------------
//  Pourquoi ce wrapper existe :
//  - La page / (page.tsx) est un Server Component (elle charge les posts depuis la BDD)
//  - Mais on a besoin d'état client pour le modal (ouvert/fermé)
//  - Et la BarreHaute ET la BarreLaterale doivent pouvoir ouvrir le modal
//
//  Solution : LayoutFeed est un Client Component qui :
//   1. Reçoit les données du serveur (utilisateur + posts) en props
//   2. Gère l'état du modal (modalOuvert)
//   3. Passe le callback onOuvrirModal à BarreHaute et BarreLaterale
//   4. Affiche le ComposeurModal
//
//  ⚠️ On PEUT passer une fonction d'un Client Component à un autre Client Component
//     (l'erreur "Event handlers cannot be passed to Client Component props"
//      arrive seulement quand on passe une fonction d'un SERVER Component)
// ============================================================================

"use client";

import { useState } from "react";
import { BarreHaute1 } from "@/components/layout/barre-haute1";
import { BarreLaterale1 } from "@/components/layout/barre-laterale1";
import { Feed1 } from "@/components/posts/feed1";
import { ComposeurModal } from "@/components/posts/composeur-modal";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
import { div } from "framer-motion/client";

interface LayoutFeedProps {
  utilisateur: UtilisateurPublic;
  postsInitiaux: PostAvecAuteur[];
  totalInit: number;
}

export function LayoutFeed1({ utilisateur, postsInitiaux, totalInit }: LayoutFeedProps) {
  // État du modal de publication
  const [modalOuvert, setModalOuvert] = useState(false);

  return (
    <div className="mx-auto min-h-screen bg-background">
      {/* Barre haute (avec le bouton + qui ouvre le modal) */}
      <BarreHaute1 utilisateur={utilisateur} onOuvrirModal={() => setModalOuvert(true)} />
      
      {/* Layout 2 colonnes : feed (gauche) + sidebar (droite, desktop only) */}
      <div className="mx-auto max-w-5xl flex">
        {/* Feed principal (prend l'espace restant) */}
        <main className="flex-1 min-w-0 border-x border-border min-h-screen">
          <Feed1
            postsInitiaux={postsInitiaux} totalInit={totalInit}
            utilisateur={utilisateur}
          />
        </main>

        {/* Sidebar droite (desktop only) */}
        <BarreLaterale1 onOuvrirModal={() => setModalOuvert(true)} />
      </div>
    </div>
  )
  
}