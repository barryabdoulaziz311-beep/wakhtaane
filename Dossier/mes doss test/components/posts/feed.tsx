// ============================================================================
//  COMPOSANT : Feed
// ----------------------------------------------------------------------------
//  Composant principal du fil d'actualité. Contient :
//   1. Le ComposeurPost (en haut, pour publier)
//   2. La liste des CartePost (les publications)
//
//  Gestion d'état :
//   - posts : tableau des posts affichés (initialement chargés depuis le serveur)
//   - chargement : true pendant qu'on récupère la page suivante
//   - When un nouveau post est créé, on l'ajoute EN TÊTE du tableau
//
//  Pourquoi un Client Component ?
//   - On a besoin d'interactivité (état, fetch, onClick)
//   - On reçoit les posts initiaux en prop depuis la page serveur
//
// NOUVEAU Etape 2 / V2
// Changements vs version précédente :
//   - Le composeur inline a été retiré (déplacé vers le modal)
//   - On utilise directement les props (plus de useState interne pour les posts)
//   - Le bouton "Actualiser" utilise router.refresh() pour re-fetch côté serveur
//   -      ...ou garder la version précendente du refresh
//
//  Pourquoi plus de useState ?
//  - Avant : on gardait les posts dans un useState, et on y ajoutait les nouveaux
//  - Maintenant : le modal appelle router.refresh() qui re-fetch côté serveur
//    → les props sont mises à jour → le composant re-render automatiquement
//  - C'est plus simple et plus idiomatique en Next.js (Server Component pattern)
//
// ============================================================================

"use client";

import { useState } from "react";
import { CartePost } from "@/components/posts/carte-post";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, Inbox } from "lucide-react";
import { toast } from "sonner";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

import { useRouter } from "next/navigation";

interface FeedProps {
  postsInitiaux: PostAvecAuteur[];
  totalInit: number;
  // L'utilisateur connecté (transmis jusqu'aux CartePost pour le menu « ... »).
  // null sur les pages publiques ; sur le feed (route protégée) il est toujours défini.
  utilisateur: UtilisateurPublic | null;
}

export function Feed({ postsInitiaux, totalInit, utilisateur }: FeedProps) {
  // Spinner du bouton « Actualiser » (seul état local nécessaire : les posts et
  // le total viennent directement des PROPS, mises à jour par router.refresh()).
  const [enCours, setEnCours] = useState(false);

  const router = useRouter();

  /**
   * Actualise le feed : router.refresh() demande à Next.js de re-exécuter
   * les Server Components de la page → les posts sont rechargés depuis la
   * BDD → les PROPS (postsInitiaux / totalInit) sont fraîches → re-render.
   * (L'ancienne version qui fetchait /api/posts mettait à jour un état qui
   * n'était jamais affiché : le bouton ne faisait rien de visible.)
   */
  function actualiser() {
    setEnCours(true);
    router.refresh();
    toast.success("Feed actualisé");
    // Petit délai pour que le spinner reste visible pendant le refresh
    setTimeout(() => setEnCours(false), 600);
  }


  return (
    <div> {/*  className="min-h-screen bg-background" */}
      {/* En-tête du feed : titre + bouton actualiser */}
      <div className="sticky top-14 z-30 backdrop-blur bg-background/80 border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold">Fil d&apos;actualité</h1>
          <Button variant="ghost" size="sm" onClick={actualiser} disabled={enCours} className="gap-1.5">
            {enCours ? (
              <Loader2 className="h-4 w-4 animate-pulse" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Actualiser</span>
          </Button>
        </div>
      </div>

      {/* Liste des posts */}
      {postsInitiaux.length === 0 ? (
        //Etat vide : aucun post à afficher
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
          <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Inbox className="h-8 w-8 text-muted-foreground" />
          </div>

          <h2 className="text-lg font-semibold mb-1">Aucune publication dans Wakhtâane pour l&apos;instant</h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Sois le premier à partager quelque chose !
          </p>
        </div>
      ) : (
        // Liste des posts
        <div>
          {postsInitiaux.map((post) => (
            <CartePost key={post.id} post={post} utilisateur={utilisateur} />
          ))}

          {/* Pied du feed : info nombre total de posts */}
          <div className="py-8 text-center text-sm text-muted-foreground">
            {totalInit} publication{totalInit > 1 ? "s" : ""} au total
          </div>
        </div>
      )}
    </div>
  );

}