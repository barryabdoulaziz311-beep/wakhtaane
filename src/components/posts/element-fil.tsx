// ============================================================================
//  COMPOSANT : ElementFilCarte — un élément du fil fusionné
// ----------------------------------------------------------------------------
//  ⚡(v2.4) — fichier AJOUTÉ.
//
//  Le feed mélange des posts et des reposts (voir ElementFil dans src/types).
//  Ce petit composant fait le « déballage » :
//   - element.type === "post"   → une simple CartePost
//   - element.type === "repost" → une ligne « X a repartagé » AU-DESSUS
//                                 d'une CartePost (le post reposté)
//
//  Pourquoi un composant séparé ? Pour que Feed.tsx reste simple (il boucle
//  et délègue) et que le rendu du repost soit modifiable sans toucher au
//  reste du fil. Même philosophie que ApercuMedias : un rendu récurrent =
//  un composant.
// ============================================================================

"use client";

import Link from "next/link";
import { Repeat2 } from "lucide-react";
import { CartePost } from "@/components/posts/carte-post";
import type { ElementFil, UtilisateurPublic } from "@/types";

interface ElementFilCarteProps {
  element: ElementFil; // l'élément à afficher (post OU repost)
  utilisateur: UtilisateurPublic | null; // l'utilisateur connecté (pour CartePost)
}

export function ElementFilCarte({ element, utilisateur }: ElementFilCarteProps) {
  // --- Cas 1 : un repost sans texte → l'étiquette + le post reposté ---
  if (element.type === "repost") {
    const { reposteur, post } = element;
    // Nom affiché : prénom(s) + nom si possible, sinon le pseudo
    const nomReposteur =
      [reposteur.prenoms, reposteur.nom].filter(Boolean).join(" ") || reposteur.pseudo;

    return (
      <div>
        {/* Étiquette « X a repartagé » — cliquable vers le profil du reposteur.
            text-xs text-muted-foreground : discret, comme sur X. */}
        <div className="flex items-center gap-2 px-4 pt-3 text-[13px] text-muted-foreground">
          <Repeat2 className="h-3.5 w-3.5 text-green-500" />
          <Link
            href={`/profil/${reposteur.pseudo}`}
            className="font-medium hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {nomReposteur}
          </Link>
          <span>a repartagé</span>
        </div>

        {/* Le post reposté, comme n'importe quelle carte du fil */}
        <CartePost post={post} utilisateur={utilisateur} />
      </div>
    );
  }

  // --- Cas 2 : un post normal → la carte telle quelle ---
  return <CartePost post={element.post} utilisateur={utilisateur} />;
}
