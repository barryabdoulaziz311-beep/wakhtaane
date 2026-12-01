// ============================================================================
//  COMPOSANT : CartePostDetaillee — affichage détaillé d'un post (page /post/[id])
// ----------------------------------------------------------------------------
//  ⚠️ Ce composant est un CLIENT COMPONENT ("use client") car il utilise
//     des onClick (bouton retour, options, like, etc.)
// ============================================================================

"use client";

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Heart, MessageCircle, Repeat2, BarChart3, MoreHorizontal,
  ArrowLeft, CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GrilleMedias } from "@/components/posts/grille-medias";
import type { PostAvecAuteur } from "@/types";
import { toast } from "sonner";

interface CartePostDetailleeProps {
  post: PostAvecAuteur;
}

// Formate la date complète : "5 août 2026 à 14:30"
function formaterDateComplete(dateIso: string): string {
  const date = new Date(dateIso);
  return date.toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export function CartePostDetaillee({ post }: CartePostDetailleeProps) {
  const auteur = post.auteur;
  const couleurAvatar = auteur.couleur ?? "#0d9488";
  const nomComplet = [auteur.prenoms, auteur.nom].filter(Boolean).join(" ") || auteur.pseudo;
  const urlProfil = `/profil/${auteur.pseudo}`;

  return (
    <div>
      {/* === EN-TÊTE : bouton retour === */}
      <div className="flex items-center gap-4 px-4 py-2 border-b border-border">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => window.history.back()}
          aria-label="Retour"
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="font-bold text-lg">Publication</h1>
      </div>

      {/* === CORPS DU POST === */}
      <article className="p-4">
        {/* Ligne d'en-tête : avatar + nom + @pseudo + menu */}
        <div className="flex items-start gap-3">
          {/* Avatar cliquable → page profil */}
          <Link href={urlProfil} aria-label={`Voir le profil de ${auteur.pseudo}`}>
            <Avatar className="h-12 w-12 hover:opacity-80 transition-opacity">
              {auteur.imageProfil && (
                <AvatarImage src={auteur.imageProfil} alt={auteur.pseudo} />
              )}
              <AvatarFallback style={{ backgroundColor: couleurAvatar }} className="text-white font-medium">
                {auteur.initiales}
              </AvatarFallback>
            </Avatar>
          </Link>

          <div className="flex-1 min-w-0">
            {/* Nom cliquable → page profil */}
            <Link href={urlProfil} className="hover:underline">
              <span className="font-bold text-[15px]">{nomComplet}</span>
            </Link>
            <p className="text-sm text-muted-foreground">@{auteur.pseudo}</p>
          </div>

          {/* Menu options (placeholder) */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toast.info("Options — à venir")}
            aria-label="Plus d'options"
            className="rounded-full text-muted-foreground hover:text-foreground"
          >
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>

        {/* Contenu texte */}
        <div className="mt-3 text-lg leading-relaxed whitespace-pre-wrap break-words">
          {post.contenu}
        </div>

        {/* Médias (grille d'images) */}
        {post.medias.length > 0 && (
          <div className="mt-3">
            <GrilleMedias medias={post.medias} />
          </div>
        )}

        {/* Date complète */}
        <div className="mt-4 pb-3 border-b border-border flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <time dateTime={post.createdAt}>{formaterDateComplete(post.createdAt)}</time>
        </div>

        {/* === BOUTONS D'ACTION (avec compteurs) === */}
        <div className="mt-3 pb-3 border-b border-border flex items-center justify-around text-sm">
          {/* Commenter */}
          <button
            onClick={() => toast.info("Commentaires — à venir")}
            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-2"
            aria-label="Commenter"
          >
            <span className="h-9 w-9 flex items-center justify-center rounded-full group-hover:bg-primary/10 transition-colors">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span className="font-medium tabular-nums">0</span>
          </button>

          {/* Repost */}
          <button
            onClick={() => toast.info("Repost — à venir")}
            className="group flex items-center gap-2 text-muted-foreground hover:text-green-500 transition-colors py-2"
            aria-label="Repartager"
          >
            <span className="h-9 w-9 flex items-center justify-center rounded-full group-hover:bg-green-500/10 transition-colors">
              <Repeat2 className="h-5 w-5" />
            </span>
            <span className="font-medium tabular-nums">0</span>
          </button>

          {/* Aimer */}
          <button
            onClick={() => toast.info("Likes — à venir")}
            className="group flex items-center gap-2 text-muted-foreground hover:text-rose-500 transition-colors py-2"
            aria-label="Aimer"
          >
            <span className="h-9 w-9 flex items-center justify-center rounded-full group-hover:bg-rose-500/10 transition-colors">
              <Heart className="h-5 w-5" />
            </span>
            <span className="font-medium tabular-nums">0</span>
          </button>

          {/* Vues */}
          <button
            onClick={() => toast.info("Vues — à venir")}
            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-2"
            aria-label="Vues"
          >
            <span className="h-9 w-9 flex items-center justify-center rounded-full group-hover:bg-primary/10 transition-colors">
              <BarChart3 className="h-5 w-5" />
            </span>
            <span className="font-medium tabular-nums">0</span>
          </button>
        </div>

        {/* === ZONE COMMENTAIRES (placeholder) === */}
        <div className="mt-6">
          <h2 className="font-bold text-lg mb-4">Commentaires</h2>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
              <MessageCircle className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-semibold">Les commentaires arrivent bientôt</p>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              Cette fonctionnalité sera disponible dans une prochaine étape.
              Tu pourras alors répondre à ce post et interagir avec les autres utilisateurs.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
