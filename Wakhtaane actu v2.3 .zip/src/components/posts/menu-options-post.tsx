// ============================================================================
//  COMPOSANT : MenuOptionsPost — menu « ... » des options d'une publication
// ----------------------------------------------------------------------------
//  Affiche un menu déroulant (DropdownMenu shadcn) sur chaque CartePost :
//   - Si je suis l'AUTEUR du post  → « Supprimer » (appelle DELETE /api/posts/[id])
//   - Si je regarde le post d'un autre → « Signaler » (fonctionnalité à venir)
//   - Dans tous les cas              → « Copier le lien » du post
//
//  ⚠️ IMPORTANT — pourquoi « utilisateur » arrive en PROP :
//  L'utilisateur connecté est une donnée SERVEUR (cookie JWT + Prisma).
//  Ce composant est un CLIENT Component : il ne peut PAS appeler
//  obtenirUtilisateurCourant() lui-même. Le parent (page serveur → Feed →
//  CartePost) lui transmet l'utilisateur (ou null si visiteur non connecté).
// ============================================================================

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Trash2, Flag, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  DropdownMenuLabel, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

interface MenuOptionsPostProps {
  post: PostAvecAuteur; // le post pour lequel on affiche le menu
  utilisateur: UtilisateurPublic | null; // l'utilisateur connecté (null si visiteur)
  onDeleteRollback?: (id: string) => void; // callback optionnel de rollback après suppression
}


export function MenuOptionsPost({ post, utilisateur }: MenuOptionsPostProps) {
  const router = useRouter();
  const [enCours, setEnCours] = useState(false); // true pendant qu'une action est en cours

  // Suis-je l'auteur du post ? (null-safe : un visiteur non connecté ne l'est jamais)
  const estAuteur = utilisateur ? post.auteur.id === utilisateur.id : false;

  /**
   * Copie le lien public du post dans le presse-papier.
   * window.location.origin = « http://localhost:3000 » par exemple.
   */
  async function copierLienPost() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/post/${post.id}`);
      toast.success("Lien copié dans le presse-papier");
    } catch {
      toast.error("Impossible de copier le lien");
    }
  }

  /**
   * Supprime le post (uniquement si on en est l'auteur).
   * Le serveur vérifie DE NOUVEAU l'autorisation (on ne fait jamais confiance
   * au client seul) → si ça échoue on affiche l'erreur sans toucher l'UI.
   */
  async function supprimerPost(idPost: string) {
    setEnCours(true);

    // Confirmation simple du navigateur avant suppression
    const confirme = window.confirm("Êtes-vous sûr de vouloir supprimer ce post ? Cette action est irréversible.")
    if (!confirme) {
      setEnCours(false);
      return;
    }

    try {
      const reponse = await fetch(`/api/posts/${idPost}`, {
        method: "DELETE",
        credentials: "include",
      });
      const donnees = await reponse.json();
      if (!reponse.ok || !donnees.ok) {
        throw new Error(donnees.message ?? "Erreur lors de la suppression du post");
      }
      toast.success("Post supprimé avec succès");
      // router.refresh() → Next.js re-exécute les Server Components de la page
      // → la liste des posts est rechargée depuis la BDD → le post disparaît.
      router.refresh();
    } catch (erreur) {
      toast.error(erreur instanceof Error ? erreur.message : "Erreur lors de la suppression du post");
    } finally {
      setEnCours(false);
    }
  }

  return (
    <DropdownMenu>
      {/* Trigger : bouton rond avec l'icône « ... » (MoreHorizontal) */}
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon"
          aria-label="Options du post"
          disabled={enCours}
          className="rounded-full text-muted-foreground hover:text-foreground h-8 w-8"
        >
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>

      {/* Contenu du menu (aligné à droite du bouton) */}
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>Options du post</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {/* --- Supprimer : visible UNIQUEMENT si je suis l'auteur --- */}
        {estAuteur ? (
          <DropdownMenuItem
            onClick={() => supprimerPost(post.id)}
            disabled={enCours}
            className="text-destructive focus:text-destructive"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Supprimer
          </DropdownMenuItem>
        ) : (
          /* --- Signaler : pour les posts des AUTRES (API à venir) --- */
          <DropdownMenuItem onClick={() => toast.info("Signalement — à venir dans une prochaine étape")}>
            <Flag className="h-4 w-4 mr-2" />
            Signaler
          </DropdownMenuItem>
        )}

        {/* --- Copier le lien : visible pour tous --- */}
        <DropdownMenuItem onClick={copierLienPost}>
          <Link2 className="h-4 w-4 mr-2" />
          Copier le lien
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
