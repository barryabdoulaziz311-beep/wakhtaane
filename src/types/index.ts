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
  nbVues?:          number;              // ⚡(v2.8) total de vues (connectés)
  nbDesaimes?:      number;              // ⚡(v2.13) total de « je n'aime pas »
  aimeParMoi?:      boolean;             // l'utilisateur connecté a-t-il aimé ?
  desaimeParMoi?:   boolean;             // ⚡(v2.13) a-t-il cliqué « je n'aime pas » ?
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

// ============================================================================
//  ⚡(v2.2) — Types du profil partagés (rétablis en v2.4)
// ----------------------------------------------------------------------------
//  Avant, l'interface ProfilPublic était recopiée à 3 endroits (page profil,
//  page-profil-client, API) et chacune pouvait diverger. Même idée que
//  serialisation-post.ts : une définition, un seul endroit.
// ============================================================================

// Les compteurs affichés en haut du profil
export interface CompteursProfil {
  nbPosts:       number;
  nbAbonnes:     number; // ceux qui me suivent
  nbAbonnements: number; // ceux que je suis
  // (nbVues a existé de la v2.8 à la v2.12 : total des vues des posts du
  //  profil, affiché à côté des abonnés. Retiré en v2.13 à la demande de
  //  l'apprenti — les vues restent visibles post par post, sur les cartes
  //  et la page détail.)
}

// La réponse « profil public » : utilisateur + ses posts + compteurs
// + l'état du suivi pour le visiteur connecté.
export interface ProfilPublic {
  utilisateur: UtilisateurPublic;
  posts:       PostAvecAuteur[];
  compteurs:   CompteursProfil;
  // null = visiteur non connecté ; true = je suis abonné à ce profil
  // (utilisé par le bouton « Suivre » de BandeauProfil)
  abonneParMoi: boolean | null;
  // ⚡(v2.8) — données des onglets « Commentaires » et « Reposts ».
  // Optionnelles : la PAGE profil les remplit toujours ; l'API
  // /api/utilisateurs/[pseudo] (utilitaire) ne les renvoie pas — le rendu
  // fait `profil.commentaires ?? []`.
  commentaires?: CommentaireProfil[];
  reposts?:      ElementFil[];
  // ⚡(v2.9) — données de l'onglet « Aimés » : les posts aimés PAR LE
  // PROFIL VISITÉ (pas par le visiteur !). Même règle d'optionnalité que
  // les deux autres : seul la page profil les remplit → `profil.aimes ?? []`.
  aimes?:        PostAvecAuteur[];
}

// ⚡(v2.8) — un commentaire affiché dans l'onglet « Commentaires » du profil :
// le commentaire + une version ALLÉGÉE du post parent (juste assez pour le
// lien « En réponse à @x : « extrait… » » — pas besoin des compteurs).
export interface CommentaireProfil extends CommentaireAvecAuteur {
  post: {
    id: string;          // pour le lien /post/[id]
    contenu: string;     // l'extrait affiché
    auteurPseudo: string; // « En réponse à @… »
  };
}

// ============================================================================
//  ⚡(v2.13) — NOTIFICATIONS
// ----------------------------------------------------------------------------
//  Une notification telle que le client la reçoit (via GET /api/notifications).
//  Le « texte » n'est PAS stocké en BDD : on stocke le TYPE + l'acteur + les
//  liens, et c'est le client qui formule (« X a aimé ta publication ») —
//  comme ça, changer une phrase ne demande AUCUNE migration de données.
// ============================================================================
export interface NotificationAffichable {
  id:        string;
  type:      "like" | "commentaire" | "repost" | "citation" | "abonnement";
  lu:        boolean;         // false → le point de la cloche
  createdAt: string;          // ISO string
  acteur:    UtilisateurPublic; // celui qui a fait l'action (avatar, pseudo…)
  post?: { id: string; contenu: string } | null;      // le post concerné
  commentaire?: { contenu: string } | null;           // le commentaire écrit
}

// ============================================================================
//  ⚡(v2.4) — Élément du FIL FUSIONNÉ (feed)
// ----------------------------------------------------------------------------
//  Le fil d'actualité mélange désormais DEUX sortes de choses :
//   - des POSTS normaux (originaux et citations)
//   - des REPOSTS sans texte (une ligne de la table Repost)
//
//  Pour afficher les deux dans une seule liste triée par date, on les emballe
//  dans un type commun. La « date » fait office de clé de tri :
//   - pour un post    → la date de PUBLICATION du post
//   - pour un repost  → la date du REPOST (c'est elle qui compte : sur X,
//                       un repost remonte dans le fil le jour où on le repartage)
// ============================================================================
export type ElementFil =
  | { type: "post";   post: PostAvecAuteur; date: string }
  | { type: "repost"; post: PostAvecAuteur; reposteur: UtilisateurPublic; date: string };

// Réponse standardisée des API routes
export interface ReponseApi<T = unknown> {
  ok:       boolean;
  message?: string;
  donnees?: T;
  erreurs?: Record<string, string>; // erreurs de validation champ par champ
}
