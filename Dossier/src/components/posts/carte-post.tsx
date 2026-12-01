// ============================================================================
//  COMPOSANT : CartePost
// ----------------------------------------------------------------------------
//  Affiche UN post dans le feed. Layout style X/Twitter :
//
//    [Avatar]  Prénom Nom @pseudo · 2h
//              Texte du post ici, sur plusieurs lignes si besoin.
//              [Image(s) si présentes — à venir]
//
//              ❤️ 12    💬 3    🔁 5    👁 142
//              (les interactions seront ajoutées plus tard)
//
//  Pour le MVP on affiche juste le texte + les compteurs factices.
// ============================================================================

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, MessageCircle, Repeat2, BarChart3, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PostAvecAuteur } from "@/types";

// ----------------------------------------------------------------------------
//  Utilitaire : formater la date en relatif (« il y a 5 min », « il y a 2 h »)
// ----------------------------------------------------------------------------
function formaterDateRelative(dateIso: string): string {
  const date = new Date(dateIso);
  const maintenant = new Date();
  const diffMs = maintenant.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHeure = Math.floor(diffMin / 60);
  const diffJour = Math.floor(diffHeure / 24);

  if (diffSec < 60) return "à l'instant";
  if (diffMin < 60) return `il y a ${diffMin} min`;
  if (diffHeure < 24) return `il y a ${diffHeure} h`;
  if (diffJour < 7) return `il y a ${diffJour} j`;

  // Au-delà d'une semaine : date classique
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: date.getFullYear() !== maintenant.getFullYear() ? "numeric" : undefined,
  });
}

interface CartePostProps {
  post: PostAvecAuteur;
}

export function CartePost({ post }: CartePostProps) {
  const auteur = post.auteur;
  const nomComplet = [auteur.prenoms, auteur.nom].filter(Boolean).join(" ") || auteur.pseudo;

  return (
    <article className="border-b border-border p-4 hover:bg-secondary/30 transition-colors">
      <div className="flex gap-3">
        {/* Avatar de l'auteur */}
        <Avatar className="h-11 w-11 shrink-0">
          <AvatarFallback
            style={{ backgroundColor: auteur.couleur }}
            className="text-white font-medium"
          >
            {auteur.initiales}
          </AvatarFallback>
        </Avatar>

        {/* Corps du post */}
        <div className="flex-1 min-w-0">
          {/* Ligne d'en-tête : nom + pseudo + date + menu */}
          <div className="flex items-center gap-1 text-sm">
            <span className="font-semibold text-foreground hover:underline cursor-pointer truncate">
              {nomComplet}
            </span>
            <span className="text-muted-foreground truncate">
              @{auteur.pseudo}
            </span>
            <span className="text-muted-foreground">·</span>
            <time
              dateTime={post.createdAt}
              className="text-muted-foreground hover:underline cursor-pointer whitespace-nowrap"
              title={new Date(post.createdAt).toLocaleString("fr-FR")}
            >
              {formaterDateRelative(post.createdAt)}
            </time>

            {/* Menu « ... » à droite (supprimer son post, etc. — à venir) */}
            <div className="ml-auto">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground"
                aria-label="Plus d'options"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Contenu texte du post */}
          {/* whitespace-pre-wrap : conserve les retours à la ligne tapés par l'user */}
          {/* break-words : casse les mots très longs pour ne pas casser la mise en page */}
          <div className="mt-1 text-[15px] leading-relaxed whitespace-pre-wrap break-words">
            {post.contenu}
          </div>

          {/* Médias (images) — à venir. Pour l'instant placeholder si medias.length > 0 */}
          {post.medias.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl overflow-hidden">
              {post.medias.map((m) => (
                <img
                  key={m.id}
                  src={m.url}
                  alt="Média du post"
                  className="w-full h-full object-cover aspect-square"
                />
              ))}
            </div>
          )}

          {/* Ligne d'actions : like, commentaire, repartager, vues (placeholders) */}
          <div className="mt-3 flex items-center justify-between max-w-md text-muted-foreground">
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 px-2"
              aria-label="Commenter"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="text-xs tabular-nums">0</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-muted-foreground hover:text-green-500 hover:bg-green-500/10 px-2"
              aria-label="Repartager"
            >
              <Repeat2 className="h-4 w-4" />
              <span className="text-xs tabular-nums">0</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 px-2"
              aria-label="Aimer"
            >
              <Heart className="h-4 w-4" />
              <span className="text-xs tabular-nums">0</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 px-2"
              aria-label="Vues"
            >
              <BarChart3 className="h-4 w-4" />
              <span className="text-xs tabular-nums">0</span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
