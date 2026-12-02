// ============================================================================
//  COMPOSANT : MenuOptionsPost — menu « ... » des options d'une publication
// ----------------------------------------------------------------------------
//  Affiche un menu déroulant (DropdownMenu shadcn) sur chaque CartePost :
//   - Si je suis l'AUTEUR du post  → « Modifier » ⚡(v2.4) + « Supprimer »
//   - Si je regarde le post d'un autre → « Signaler » (fonctionnalité à venir)
//   - Dans tous les cas              → « Copier le lien » du post
//
//  ⚠️ IMPORTANT — pourquoi « utilisateur » arrive en PROP :
//  L'utilisateur connecté est une donnée SERVEUR (cookie JWT + Prisma).
//  Ce composant est un CLIENT Component : il ne peut PAS appeler
//  obtenirUtilisateurCourant() lui-même. Le parent (page serveur → Feed →
//  CartePost) lui transmet l'utilisateur (ou null si visiteur non connecté).
//
//  ⚡(v2.4) — « Modifier » ouvre le ModalEditionPost (textarea pré-rempli +
//      gestion des images existantes/nouvelles), qui appelle PATCH
//      /api/posts/[id]. Le CRUD post est désormais complet : Créer (POST),
//      Lire (GET), Modifier (PATCH), Supprimer (DELETE).
//
//  ⚡(v2.12) — BUG CORRIGÉ (le plus sournois de la série) : le déclencheur
//      « ... » vit DANS la <article onClick={allerPost}> de CartePost. Le
//      clic sur « ... » remontait donc jusqu'à l'article → navigation vers
//      /post/[id] PENDANT que le menu s'ouvrait. Résultat : « Supprimer »
//      → page Not Found (le post n'existe plus), « Modifier » → le modal
//      s'ouvrait puis disparaissait (la page détail remplaçait le feed).
//      Solution : e.stopPropagation() sur le déclencheur — le clic ouvre le
//      menu, POINT, il ne navigue plus nulle part.
// ============================================================================

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Trash2, Flag, Link2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  DropdownMenuLabel, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
// ⚡(v2.4) — le modal de modification (PATCH /api/posts/[id])
import { ModalEditionPost } from "@/components/posts/modal-edition-post";

interface MenuOptionsPostProps {
  post: PostAvecAuteur; // le post pour lequel on affiche le menu
  utilisateur: UtilisateurPublic | null; // l'utilisateur connecté (null si visiteur)
  onDeleteRollback?: (id: string) => void; // callback optionnel de rollback après suppression
}


export function MenuOptionsPost({ post, utilisateur }: MenuOptionsPostProps) {
  const router = useRouter();
  const [enCours, setEnCours] = useState(false); // true pendant qu'une action est en cours
  // ⚡(v2.4) — état du modal « Modifier la publication »
  const [editionOuverte, setEditionOuverte] = useState(false);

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
      {/* Trigger : bouton rond avec l'icône « ... » (MoreHorizontal)
          ⚡(v2.12) — onClick stopPropagation : sans lui, le clic traverse
          le bouton et remonte jusqu'au <article onClick={allerPost}> de la
          carte → navigation parasite vers la page détail (cf. bandeau). */}
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon"
          aria-label="Options du post"
          disabled={enCours}
          onClick={(e) => e.stopPropagation()}
          className="rounded-full text-muted-foreground hover:text-foreground h-8 w-8"
        >
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>

      {/* Contenu du menu (aligné à droite du bouton) */}
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>Options du post</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {/* --- Modifier ⚡(v2.4) : visible UNIQUEMENT si je suis l'auteur.
            Ouvre le ModalEditionPost (pré-rempli) — voir ce fichier. --- */}
        {estAuteur && (
          <DropdownMenuItem
            onClick={() => setEditionOuverte(true)}
            disabled={enCours}
          >
            <Pencil className="h-4 w-4 mr-2" />
            Modifier
          </DropdownMenuItem>
        )}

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

      {/* ⚡(v2.4) — le modal d'édition vit ICI (et non dans CartePost) :
          c'est le menu qui sait QUAND l'ouvrir, il porte donc la fenêtre.
          On ne le rend que si l'utilisateur est connecté (l'auteur), sinon
          inutile de monter le composant. */}
      {utilisateur && (
        <ModalEditionPost
          post={post}
          utilisateur={utilisateur}
          ouvert={editionOuverte}
          onFermer={() => setEditionOuverte(false)}
        />
      )}
    </DropdownMenu>
  )
}
