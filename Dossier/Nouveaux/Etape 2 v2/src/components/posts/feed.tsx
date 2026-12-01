// ============================================================================
//  COMPOSANT : Feed — fil d'actualité (liste des posts)
// ----------------------------------------------------------------------------
//  Changements vs version précédente :
//   - Le composeur inline a été retiré (déplacé vers le modal)
//   - On utilise directement les props (plus de useState interne pour les posts)
//   - Le bouton "Actualiser" utilise router.refresh() pour re-fetch côté serveur
//
//  Pourquoi plus de useState ?
//  - Avant : on gardait les posts dans un useState, et on y ajoutait les nouveaux
//  - Maintenant : le modal appelle router.refresh() qui re-fetch côté serveur
//    → les props sont mises à jour → le composant re-render automatiquement
//  - C'est plus simple et plus idiomatique en Next.js (Server Component pattern)
// ============================================================================

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CartePost } from "@/components/posts/carte-post";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, Inbox } from "lucide-react";
import { toast } from "sonner";
import type { PostAvecAuteur } from "@/types";

interface FeedProps {
  postsInitiaux: PostAvecAuteur[];
  totalInit: number;
}

export function Feed({ postsInitiaux, totalInit }: FeedProps) {
  const router = useRouter();
  const [enCours, setEnCours] = useState(false);

  // Actualise le feed en demandant à Next.js de re-exécuter les Server Components
  function actualiser() {
    setEnCours(true);
    router.refresh();
    toast.success("Feed actualisé");
    // Petit délai pour que le spinner reste visible pendant le refresh
    setTimeout(() => setEnCours(false), 600);
  }

  return (
    <div>
      {/* En-tête du feed : titre + bouton actualiser */}
      <div className="sticky top-14 z-30 backdrop-blur bg-background/80 border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold">Fil d&apos;actualité</h1>
          <Button variant="ghost" size="sm" onClick={actualiser} disabled={enCours} className="gap-1.5">
            {enCours ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            <span className="hidden sm:inline">Actualiser</span>
          </Button>
        </div>
      </div>

      {/* Liste des posts */}
      {postsInitiaux.length === 0 ? (
        // État vide : aucun post
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
          <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Inbox className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold mb-1">Aucune publication pour l&apos;instant</h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Clique sur « Publier » pour écrire ta première publication.
          </p>
        </div>
      ) : (
        <div>
          {postsInitiaux.map((post) => (
            <CartePost key={post.id} post={post} />
          ))}
          {/* Pied du feed : nombre total de publications */}
          <div className="py-8 text-center text-sm text-muted-foreground">
            {totalInit} publication{totalInit > 1 ? "s" : ""} au total
          </div>
        </div>
      )}
    </div>
  );
}
