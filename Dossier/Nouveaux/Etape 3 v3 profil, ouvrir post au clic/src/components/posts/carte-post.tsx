// ============================================================================
//  COMPOSANT : CartePost — affiche UN post dans le feed (style X/Twitter)
// ----------------------------------------------------------------------------
//  Changements vs version précédente :
//   - Avatar, nom, @pseudo → cliquables (redirigent vers /profil/[pseudo])
//   - Le corps du post (texte + images) → cliquable (redirige vers /post/[id])
//   - Les boutons d'action restent cliquables indépendamment (stopPropagation)
// ============================================================================

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Repeat2, BarChart3, MoreHorizontal } from "lucide-react";
import type { PostAvecAuteur } from "@/types";
import { GrilleMedias } from "@/components/posts/grille-medias";
import { toast } from "sonner";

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
  const router = useRouter();
  const auteur = post.auteur;
  const couleurAvatar = auteur.couleur ?? "#0d9488";
  const nomComplet = [auteur.prenoms, auteur.nom].filter(Boolean).join(" ") || auteur.pseudo;
  const urlProfil = `/profil/${auteur.pseudo}`;
  const urlPost = `/post/${post.id}`;

  /**
   * Navigue vers la page de détail du post.
   * Utilisée quand on clique sur le corps du post (texte/images).
   */
  function allerAuPost() {
    router.push(urlPost);
  }

  /**
   * Empêche le clic de se propager au parent.
   * À utiliser sur les éléments cliquables (avatar, nom, boutons d'action)
   * pour éviter que le clic déclenche aussi l'ouverture du post.
   */
  function stopperPropagation(e: React.MouseEvent) {
    e.stopPropagation();
  }

  return (
    <article
      className="border-b border-border p-4 hover:bg-secondary/30 transition-colors cursor-pointer"
      onClick={allerAuPost}  // ← clic n'importe où dans l'article → page de détail
    >
      <div className="flex gap-3">
        {/* === Avatar (cliquable → profil) === */}
        <Link
          href={urlProfil}
          onClick={stopperPropagation}
          aria-label={`Voir le profil de ${auteur.pseudo}`}
        >
          <Avatar className="h-11 w-11 shrink-0 hover:opacity-80 transition-opacity">
            {auteur.imageProfil && (
              <AvatarImage src={auteur.imageProfil} alt={auteur.pseudo} />
            )}
            <AvatarFallback style={{ backgroundColor: couleurAvatar }} className="text-white font-medium">
              {auteur.initiales}
            </AvatarFallback>
          </Avatar>
        </Link>

        <div className="flex-1 min-w-0">
          {/* === En-tête : nom + pseudo + date + menu === */}
          <div className="flex items-center gap-1 text-sm">
            {/* Nom (cliquable → profil) */}
            <Link
              href={urlProfil}
              onClick={stopperPropagation}
              className="font-semibold text-foreground hover:underline truncate"
            >
              {nomComplet}
            </Link>
            {/* @pseudo (cliquable → profil) */}
            <Link
              href={urlProfil}
              onClick={stopperPropagation}
              className="text-muted-foreground hover:underline truncate"
            >
              @{auteur.pseudo}
            </Link>
            <span className="text-muted-foreground">·</span>
            <time
              dateTime={post.createdAt}
              className="text-muted-foreground hover:underline cursor-pointer whitespace-nowrap"
              title={new Date(post.createdAt).toLocaleString("fr-FR")}
              onClick={stopperPropagation}
            >
              {formaterDateRelative(post.createdAt)}
            </time>
            <div className="ml-auto">
              <button
                onClick={(e) => { stopperPropagation(e); toast.info("Options — à venir"); }}
                className="h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary"
                aria-label="Plus d'options"
              >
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
              PATTERN "group" DE TAILWIND :
              - "group" sur le conteneur parent
              - "group-hover:*" sur les enfants
              → Quand on survole N'IMPORTE QUEL enfant, TOUS les group-hover
                se déclenchent en même temps.
              → Icône + texte changent de couleur, fond arrondi seulement
                sur l'icône (le bouton a rounded-full, le span n'a pas de fond).
              ==================================================================== */}
          <div
            className="mt-3 flex items-center justify-between max-w-md text-muted-foreground"
            onClick={stopperPropagation}  // ← empêche le clic sur les boutons d'ouvrir le post
          >
            {/* COMMENTER */}
            <button
              onClick={() => router.push(urlPost)}
              className="group flex items-center gap-1.5 cursor-pointer"
              aria-label="Commenter"
            >
              <span className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                <MessageCircle className="h-4 w-4 transition-colors group-hover:text-primary" />
              </span>
              <span className="text-xs tabular-nums transition-colors group-hover:text-primary">0</span>
            </button>

            {/* REPARTAGER */}
            <button
              onClick={() => toast.info("Repost — à venir")}
              className="group flex items-center gap-1.5 cursor-pointer"
              aria-label="Repartager"
            >
              <span className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-green-500/10 group-hover:text-green-500">
                <Repeat2 className="h-4 w-4 transition-colors group-hover:text-green-500" />
              </span>
              <span className="text-xs tabular-nums transition-colors group-hover:text-green-500">0</span>
            </button>

            {/* AIMER */}
            <button
              onClick={() => toast.info("Likes — à venir")}
              className="group flex items-center gap-1.5 cursor-pointer"
              aria-label="Aimer"
            >
              <span className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-rose-500/10 group-hover:text-rose-500">
                <Heart className="h-4 w-4 transition-colors group-hover:text-rose-500" />
              </span>
              <span className="text-xs tabular-nums transition-colors group-hover:text-rose-500">0</span>
            </button>

            {/* VUES */}
            <button
              onClick={() => toast.info("Vues — à venir")}
              className="group flex items-center gap-1.5 cursor-pointer"
              aria-label="Vues"
            >
              <span className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                <BarChart3 className="h-4 w-4 transition-colors group-hover:text-primary" />
              </span>
              <span className="text-xs tabular-nums transition-colors group-hover:text-primary">0</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
