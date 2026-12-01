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
// ============================================================================

"use client";

import { useState } from "react";
import { ComposeurPost } from "@/components/posts/composeur-post";
import { CartePost } from "@/components/posts/carte-post";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, Inbox } from "lucide-react";
import { toast } from "sonner";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

interface FeedProps {
  utilisateur: UtilisateurPublic;
  postsInitiaux: PostAvecAuteur[];
  totalInit: number;
}

export function Feed({ utilisateur, postsInitiaux, totalInit }: FeedProps) {
  // État local des posts. On démarre avec les posts passés en prop
  // (qui viennent du Server Component / page serveur).
  const [posts, setPosts] = useState<PostAvecAuteur[]>(postsInitiaux);
  const [enCours, setEnCours] = useState(false);
  const [total, setTotal] = useState(totalInit);

  /**
   * Appelé quand un nouveau post est créé depuis le composeur.
   * On l'ajoute en TÊTE du tableau (le plus récent en premier).
   */
  function gererPostCree(nouveauPost: PostAvecAuteur) {
    setPosts((ancien) => [nouveauPost, ...ancien]);
    setTotal((t) => t + 1);
  }

  /**
   * Recharge le feed depuis le serveur (bouton « Actualiser »).
   */
  async function actualiser() {
    setEnCours(true);
    try {
      const reponse = await fetch("/api/posts?limite=20", { credentials: "include" });
      const donnees = await reponse.json();
      if (donnees.ok) {
        setPosts(donnees.donnees.posts);
        setTotal(donnees.donnees.total);
        toast.success("Feed actualisé");
      } else {
        toast.error("Impossible d'actualiser");
      }
    } catch {
      toast.error("Erreur réseau");
    } finally {
      setEnCours(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* En-tête du feed : titre + bouton actualiser */}
      <div className="sticky top-14 z-30 backdrop-blur bg-background/80 border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold">Fil d&apos;actualité</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={actualiser}
            disabled={enCours}
            className="gap-1.5"
          >
            {enCours ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Actualiser</span>
          </Button>
        </div>
      </div>

      {/* Composeur pour créer un nouveau post */}
      <ComposeurPost utilisateur={utilisateur} onPostCree={gererPostCree} />

      {/* Liste des posts */}
      {posts.length === 0 ? (
        // État vide : aucun post à afficher
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
          <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Inbox className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold mb-1">Aucune publication pour l&apos;instant</h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Sois le premier à partager quelque chose ! Utilise la zone ci-dessus pour écrire ta première publication.
          </p>
        </div>
      ) : (
        // Liste des posts
        <div>
          {posts.map((post) => (
            <CartePost key={post.id} post={post} />
          ))}

          {/* Pied du feed : info nombre total de posts */}
          <div className="py-8 text-center text-sm text-muted-foreground">
            {total} publication{total > 1 ? "s" : ""} au total
          </div>
        </div>
      )}
    </div>
  );
}
