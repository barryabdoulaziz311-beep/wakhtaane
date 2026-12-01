// ============================================================================
//  COMPOSANT : CartePost — affiche UN post dans le feed (style X/Twitter)
// ----------------------------------------------------------------------------
//  Changements vs version précédente :
//   - Hover corrigé avec le pattern "group" de Tailwind (voir commentaires plus bas)
//   - Utilisation du composant GrilleMedias pour afficher les images
//   - Avatar affiche la photo de profil si elle existe (AvatarImage)
// ============================================================================

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Repeat2, BarChart3, MoreHorizontal } from "lucide-react";
import type { PostAvecAuteur } from "@/types";
import { GrilleMedias } from "@/components/posts/grille-medias";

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
  return date.toLocaleDateString("fr-FR", {
    day: "numeric", month: "short",
    year: date.getFullYear() !== maintenant.getFullYear() ? "numeric" : undefined,
  });
}

interface CartePostProps {
  post: PostAvecAuteur;
}

export function CartePost({ post }: CartePostProps) {
  const auteur = post.auteur;
  const nomComplet = [auteur.prenoms, auteur.nom].filter(Boolean).join(" ") || auteur.pseudo;
  const couleurAvatar = auteur.couleur ?? "#0d9488";

  return (
    <article className="border-b border-border p-4 hover:bg-secondary/30 transition-colors">
      <div className="flex gap-3">
        {/* Avatar de l'auteur (avec photo de profil si elle existe) */}
        <Avatar className="h-11 w-11 shrink-0">
          {auteur.imageProfil && (
            <AvatarImage src={auteur.imageProfil} alt={auteur.pseudo} />
          )}
          <AvatarFallback style={{ backgroundColor: couleurAvatar }} className="text-white font-medium">
            {auteur.initiales}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          {/* === En-tête : nom + pseudo + date + menu === */}
          <div className="flex items-center gap-1 text-sm">
            <span className="font-semibold text-foreground hover:underline cursor-pointer truncate">{nomComplet}</span>
            <span className="text-muted-foreground truncate">@{auteur.pseudo}</span>
            <span className="text-muted-foreground">·</span>
            <time dateTime={post.createdAt} className="text-muted-foreground hover:underline cursor-pointer whitespace-nowrap" title={new Date(post.createdAt).toLocaleString("fr-FR")}>
              {formaterDateRelative(post.createdAt)}
            </time>
            <div className="ml-auto">
              <button className="h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary" aria-label="Plus d'options">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* === Contenu texte === */}
          <div className="mt-1 text-[15px] leading-relaxed whitespace-pre-wrap break-words">
            {post.contenu}
          </div>

          {/* === Médias (grille d'images) === */}
          {post.medias.length > 0 && (
            <div className="mt-3">
              <GrilleMedias medias={post.medias} />
            </div>
          )}

          {/* ====================================================================
              === ACTIONS : like, commentaire, repartager, vues ===
              --------------------------------------------------------------------
              PATTERN "group" DE TAILWIND — IMPORTANT À COMPRENDRE

              Problème : on veut qu'au survol, l'icône ET le texte changent
              de couleur, mais que SEUL l'icône ait un fond arrondi.

              Solution : la classe "group" sur le conteneur parent.
              - "group" marque le conteneur comme "groupe"
              - Sur les enfants, on utilise "group-hover:*" au lieu de "hover:*"
              - Quand on survole N'IMPORTE QUEL enfant, TOUS les "group-hover:*"
                se déclenchent en même temps

              Donc :
              - group-hover:text-rose-500 sur le <button> → l'icône devient rose
              - group-hover:text-rose-500 sur le <span> → le texte devient rose
              - group-hover:bg-rose-500/10 sur le <button> → fond rose
              - Le <button> a "rounded-full" → le fond est arrondi (cercle)
              - Le <span> n'a PAS de fond → pas de fond sur le texte

              Résultat : au survol, icône + texte roses, fond arrondi seulement
              sur l'icône. Exactement ce qu'on veut !
              ==================================================================== */}
          <div className="mt-3 flex items-center justify-between max-w-md text-muted-foreground">

            {/* BOUTON COMMENTER (couleur primaire/teal au hover) */}
            <div className="group flex items-center gap-1.5 cursor-pointer">
              <button
                className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary/10 group-hover:text-primary"
                aria-label="Commenter"
              >
                <MessageCircle className="h-4 w-4 transition-colors group-hover:text-primary" />
              </button>
              <span className="text-xs tabular-nums transition-colors group-hover:text-primary">0</span>
            </div>

            {/* BOUTON REPARTAGER (couleur verte au hover) */}
            <div className="group flex items-center gap-1.5 cursor-pointer">
              <button
                className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-green-500/10 group-hover:text-green-500"
                aria-label="Repartager"
              >
                <Repeat2 className="h-4 w-4 transition-colors group-hover:text-green-500" />
              </button>
              <span className="text-xs tabular-nums transition-colors group-hover:text-green-500">0</span>
            </div>

            {/* BOUTON AIMER (couleur rose au hover) */}
            <div className="group flex items-center gap-1.5 cursor-pointer">
              <button
                className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-rose-500/10 group-hover:text-rose-500"
                aria-label="Aimer"
              >
                <Heart className="h-4 w-4 transition-colors group-hover:text-rose-500" />
              </button>
              <span className="text-xs tabular-nums transition-colors group-hover:text-rose-500">0</span>
            </div>

            {/* BOUTON VUES (couleur primaire/teal au hover) */}
            <div className="group flex items-center gap-1.5 cursor-pointer">
              <button
                className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary/10 group-hover:text-primary"
                aria-label="Vues"
              >
                <BarChart3 className="h-4 w-4 transition-colors group-hover:text-primary" />
              </button>
              <span className="text-xs tabular-nums transition-colors group-hover:text-primary">0</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
