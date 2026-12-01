// ============================================================================
//  TYPES PARTAGÉS — Wakhtâane
// ----------------------------------------------------------------------------
//  Ce fichier centralise les types TypeScript utilisés à la fois côté
//  serveur (API routes) et côté client (composants React).
//
//  ⚠️  On n'exporte PAS le type Utilisateur complet de Prisma car il
//      contiendrait `motDePasse`. On définit plutôt un type « sûr »
//      (sans mot de passe) qu'on utilise partout côté client.
// ============================================================================

// L'utilisateur tel qu'on peut le transmettre au client (sans mot de passe)
export interface UtilisateurPublic {
  id:           string;
  email:        string;
  pseudo:       string;
  prenoms:       string;
  nom:          string | null;
  imageProfil:  string | null;
  couleur:      string;
  initiales:    string;
  bio:          string | null;
  createdAt:    string; //ISO string (Date sérialisée en JSON)
}

// Un média (image) attaché à un post
export interface MediaPublic {
  id:      string;
  url:     string;
  ordre:   number;
  largeur: number | null;
  hauteur: number | null;
}

// Un post tel qu'affiché dans le feed (avec son auteur et ses médias)
export interface PostAvecAuteur {
  id:         string;
  contenu:    string;
  createdAt:  string; // ISO string
  updatedAt:  string;
  auteur:     UtilisateurPublic;
  medias:     MediaPublic[];
}

// Réponse standardisée des API routes
export interface ReponseApi<T = unknown> {
  ok:       boolean;
  message?: string;
  donnees?: T;
  erreurs?: Record<string, string>; // erreurs de validation champ par champ
}