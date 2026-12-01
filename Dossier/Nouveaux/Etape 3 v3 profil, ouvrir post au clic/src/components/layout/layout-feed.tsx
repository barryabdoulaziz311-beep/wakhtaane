// ============================================================================
//  COMPOSANT : LayoutFeed — wrapper client pour la page feed
// ----------------------------------------------------------------------------
//  Changements vs version précédente :
//   - La BarreHaute gère maintenant le modal en interne (plus de onOuvrirModal)
//   - La BarreLaterale a aussi son propre modal interne
//   - Ce wrapper reçoit juste les données et les distribue
// ============================================================================

"use client";

import { BarreHaute } from "@/components/layout/barre-haute";
import { BarreLaterale } from "@/components/layout/barre-laterale";
import { Feed } from "@/components/posts/feed";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

interface LayoutFeedProps {
  utilisateur: UtilisateurPublic;
  postsInitiaux: PostAvecAuteur[];
  totalInit: number;
}

export function LayoutFeed({ utilisateur, postsInitiaux, totalInit }: LayoutFeedProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Barre haute (gère son propre modal en interne) */}
      <BarreHaute utilisateur={utilisateur} />

      {/* Layout 2 colonnes : feed (gauche) + sidebar (droite, desktop only) */}
      <div className="mx-auto max-w-5xl flex">
        {/* Feed principal (prend l'espace restant) */}
        <main className="flex-1 min-w-0 border-x border-border min-h-screen">
          <Feed postsInitiaux={postsInitiaux} totalInit={totalInit} />
        </main>

        {/* Sidebar droite (gère son propre modal en interne) */}
        <BarreLaterale utilisateur={utilisateur} />
      </div>
    </div>
  );
}
