// ============================================================================
//  TYPES : stockage-images — le résultat commun des routes d'upload
// ----------------------------------------------------------------------------
//  ⚡(v2.5) — fichier AJOUTÉ.
//
//  Un mini module de types à part (et pas dans types/index.ts) car il n'est
//  utilisé QUE côté serveur (les routes d'upload + la lib stockage-images).
//  types/index.ts, lui, est importé aussi par les composants clients : on
//  y garde uniquement ce qui circule entre serveur et client.
// ============================================================================

// Ce que renvoie sauvegarderImageWebp() : une URL (locale ou Cloudinary,
// peu importe — c'est JUSTEMENT le but) + les dimensions de l'image finale.
export interface ResultatImage {
  url: string;
  largeur: number | null;
  hauteur: number | null;
}
