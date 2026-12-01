// ============================================================================
//  COMPOSANT : GrilleMedias — affiche 1 à 4 images dans un post (style X)
// ----------------------------------------------------------------------------
//  Layouts selon le nombre d'images :
//   - 1 image : plein cadre (max 500px de haut)
//   - 2 images : 2 colonnes, carrées
//   - 3 images : 1 grande à gauche + 2 petites empilées à droite
//   - 4 images : grille 2x2, carrées
// ============================================================================

import type { MediaPublic } from "@/types";

interface GrilleMediasProps {
  medias: MediaPublic[];
}

export function GrilleMedias({ medias }: GrilleMediasProps) {
  if (medias.length === 0) return null;

  // 1 image : plein cadre
  if (medias.length === 1) {
    return (
      <div className="rounded-xl overflow-hidden border border-border">
        <img
          src={medias[0].url}
          alt="Image du post"
          className="w-full max-h-[500px] object-cover"
        />
      </div>
    );
  }

  // 2 images : 2 colonnes côte à côte
  if (medias.length === 2) {
    return (
      <div className="grid grid-cols-2 gap-0.5 rounded-xl overflow-hidden border border-border">
        {medias.map((m) => (
          <img
            key={m.id}
            src={m.url}
            alt="Image du post"
            className="w-full aspect-square object-cover"
          />
        ))}
      </div>
    );
  }

  // 3 images : 1 grande à gauche (row-span-2) + 2 petites à droite
  if (medias.length === 3) {
    return (
      <div className="grid grid-cols-2 grid-rows-2 gap-0.5 rounded-xl overflow-hidden border border-border h-64">
        <img src={medias[0].url} alt="Image du post" className="w-full h-full object-cover row-span-2" />
        <img src={medias[1].url} alt="Image du post" className="w-full h-full object-cover" />
        <img src={medias[2].url} alt="Image du post" className="w-full h-full object-cover" />
      </div>
    );
  }

  // 4 images : grille 2x2
  return (
    <div className="grid grid-cols-2 gap-0.5 rounded-xl overflow-hidden border border-border">
      {medias.map((m) => (
        <img
          key={m.id}
          src={m.url}
          alt="Image du post"
          className="w-full aspect-square object-cover"
        />
      ))}
    </div>
  );
}
