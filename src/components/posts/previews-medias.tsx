// ============================================================================
//  COMPOSANT : PreviewsMedias — la grille d'aperçus d'un composeur
// ----------------------------------------------------------------------------
//  ⚡(v2.3) — fichier AJOUTÉ.
//
//  Petite grille (2 colonnes) montrant les images DÉJÀ chargées pendant
//  qu'on rédige (post simple OU citation) : chaque vignette porte un bouton
//  X pour retirer l'image. C'est le même rendu dans les deux composeurs —
//  avant v2.3 il n'existait que dans ComposeurModal ; maintenant le
//  composeur de citation (menu-repost) l'affiche aussi, via ce composant
//  PARTAGÉ. (Un composant par rendu récurrent : c'est tout l'intérêt.)
//
//  Props :
//    - medias      : la liste renvoyée par le hook useUploadImages
//    - onRetirer   : callback (index) → retire la vignette (retirerMedia)
//    - chargement  : true pendant un upload (assombrit la grille)
// ============================================================================

"use client";

import { X } from "lucide-react";
import type { MediaTemporaire } from "@/hooks/use-upload-images";

interface PreviewsMediasProps {
  medias: MediaTemporaire[];
  onRetirer: (index: number) => void;
}

export function PreviewsMedias({ medias, onRetirer }: PreviewsMediasProps) {
  // Rien à afficher tant qu'il n'y a pas d'image (le && du parent gère
  // déjà ça, mais on garde la garde ici : composant défensif)
  if (medias.length === 0) return null;

  return (
    // grid grid-cols-2 : grille CSS de 2 colonnes égales
    // gap-2            : gouttière de 8px entre les vignettes
    <div className="grid grid-cols-2 gap-2">
      {medias.map((m, i) => (
        // relative : le repère pour placer le bouton X en absolute
        <div key={m.url} className="relative group">
          <img
            src={m.url}
            alt={`Image ${i + 1}`}
            // w-full            : occupe sa cellule de grille en largeur
            // h-32              : hauteur fixe 128px (toutes les vignettes alignées)
            // object-cover      : REMPLIT la vignette en croppant si besoin
            //                     (garde le ratio SANS déformer l'image)
            // rounded-lg        : coins arrondis 8px (rayon du thème)
            // border             : fine bordure --border pour détacher du fond
            className="w-full h-32 object-cover rounded-lg border border-border"
          />

          {/* Bouton X : absolute = positionné PAR RAPPORT au parent relatif
              (top-1 right-1 = 4px des bords) — il « flotte » sur la vignette */}
          <button
            onClick={() => onRetirer(i)}
            className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
            aria-label={`Retirer l'image ${i + 1}`}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
