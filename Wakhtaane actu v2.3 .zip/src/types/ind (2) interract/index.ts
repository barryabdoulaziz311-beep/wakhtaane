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
//
// 📌 Étape interactions : les champs ci-dessous sont OPTIONNELS (?).
//    Pourquoi ? Parce que seules les requêtes « enrichies » (celles qui
//    incluent _count et vérifient les likes de l'utilisateur connecté)
//    les remplissent. Une route qui charge juste le post ne les remplit pas,
//    et ça reste valide. Côté UI, on écrit donc `post.nbLikes ?? 0`.
//    Avantage : rien ne casse quand une route n'a pas besoin des compteurs.
export interface PostAvecAuteur {
  id:         string;
  contenu:    string;
  createdAt:  string; // ISO string
  updatedAt:  string;
  auteur:     UtilisateurPublic;
  medias:     MediaPublic[];

  // --- Interactions (optionnelles, voir la note ci-dessus) ---
  nbLikes?:         number;              // total de likes du post
  nbCommentaires?:  number;              // total de commentaires
  nbRepartages?:    number;              // total de reposts SANS texte
  aimeParMoi?:      boolean;             // l'utilisateur connecté a-t-il aimé ?
  repartageParMoi?: boolean;             // l'utilisateur connecté a-t-il repartagé ?

  // Post cité (repost AVEC texte = citation). Récursif : un post cité est
  // lui-même un PostAvecAuteur complet. null si le post d'origine a été
  // supprimé (grâce à onDelete: SetNull dans le schéma Prisma).
  citePost?: PostAvecAuteur | null;
}

// Un commentaire tel qu'affiché sous un post
export interface CommentaireAvecAuteur {
  id:        string;
  contenu:   string;
  createdAt: string; // ISO string
  updatedAt: string;
  auteur:    UtilisateurPublic;

  // --- Réponses imbriquées (fils de discussion) ---
  // repondAId null → commentaire RACINE (réponse directe au post)
  // repondAId rempli → réponse à un autre commentaire
  repondAId: string | null;

  // Pseudo de l'auteur du commentaire PARENT (uniquement pour l'étiquette
  // « En réponse à @pseudo » affichée sur les réponses). Le client en a
  // besoin sans recharger tout le fil ; le serveur le fournit gratuitement.
  repondAAuteurPseudo: string | null;
}

// Réponse standardisée des API routes
export interface ReponseApi<T = unknown> {
  ok:       boolean;
  message?: string;
  donnees?: T;
  erreurs?: Record<string, string>; // erreurs de validation champ par champ
}
