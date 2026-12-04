// ============================================================================
//  LIB : serialisation-post — convertir un post Prisma en post JSON
// ----------------------------------------------------------------------------
//  POURQUOI CE FICHIER ?
//  Avant, la sérialisation « Post Prisma (avec Dates) → PostAvecAuteur
//  (avec ISO strings) » était recopiée à 4 endroits (page.tsx, /api/posts,
//  /api/posts/[id], /post/[id]/page.tsx). Chaque copie pouvait diverger :
//  quand on a ajouté citePost (les citations), il fallait penser à le
//  sérialiser PARTOUT, sinon la citation s'affichait dans une page et pas
//  dans une autre. D'où la règle : une seule fonction, un seul endroit.
//
//  USAGE :
//    const posts = await db.post.findMany({ include: { ...INCLUDES_POST } });
//    const serialises = posts.map((p) => serialiserPost(p, {
//      aimeParMoi: idsAimes.has(p.id),
//      repartageParMoi: idsRepartages.has(p.id),
//    }));
//
//  La fonction est RÉCURSIVE pour citePost : un post qui cite un post qui
//  cite un post... — chaque niveau est sérialisé pareil. (Côté affichage,
//  on ne rend qu'un niveau de profondeur, comme X.)
// ============================================================================

import type { PostAvecAuteur } from "@/types";

// ----------------------------------------------------------------------------
//  Le « include standard » à demander à Prisma pour qu'un post soit
//  affichable : auteur public + médias + compteurs + post cité.
//  On l'exporte pour que toutes les requêtes parlent le même langage :
//    db.post.findMany({ include: INCLUDES_POST })
//  ⚠️ À utiliser TEL QUEL : les types de serialiserPost collent à cette forme.
// ----------------------------------------------------------------------------
export const INCLUDES_POST = {
  _count: {
    select: { likes: true, commentaires: true, repartages: true, desaimes: true },
  },
  auteur: {
    select: {
      id: true, pseudo: true, prenoms: true, nom: true,
      couleur: true, initiales: true, imageProfil: true,
    },
  },
  medias: { orderBy: { ordre: "asc" } as const },
  citePost: {
    include: {
      auteur: {
        select: {
          id: true, pseudo: true, prenoms: true, nom: true,
          couleur: true, initiales: true, imageProfil: true,
        },
      },
      medias: { orderBy: { ordre: "asc" } as const },
    },
  },
} as const;

// Le post tel que Prisma le renvoie AVEC INCLUDES_POST (Dates, pas encore
// sérialisé). _count et citePost sont optionnels : une requête sans ces
// includes reste acceptée par la fonction (champs omis dans la réponse).
export interface PostPrismaAffichable {
  id: string;
  contenu: string;
  createdAt: Date;
  updatedAt: Date;
  // ⚡(v2.8) — le compteur de vues (une colonne du Post, chargée avec lui).
  // Optionnel : une requête avec un `select` restreint pourrait l'omettre.
  vues?: number;
  // ⚡(v2.8) — la CLÉ de la citation. Chargée par tout `include` standard
  // (c'est un champ scalaire du Post) : elle sert à distinguer « CE post n'est
  // PAS une citation » (citePostId null) de « CE post EST une citation dont
  // l'original a été supprimé » (citePostId rempli + citePost null).
  citePostId?: string | null;
  auteur: {
    id: string;
    pseudo: string;
    prenoms: string;
    nom: string | null;
    couleur: string;
    initiales: string;
    imageProfil: string | null;
  };
  medias: {
    id: string;
    url: string;
    ordre: number;
    largeur: number | null;
    hauteur: number | null;
  }[];
  _count?: { likes: number; commentaires: number; repartages: number; desaimes: number };
  citePost?: PostPrismaAffichable | null;
}

// Drapeaux « interaction de l'utilisateur connecté » — calculés par l'appelant
// (via un Set d'ids anti-N+1, ou un findUnique sur la clé composée).
// ⚡(v2.13) — desaimeParMoi : même mécanique que aimeParMoi, table Desaime.
export interface DrapeauxPost {
  aimeParMoi?: boolean;
  desaimeParMoi?: boolean;
  repartageParMoi?: boolean;
}

/**
 * Sérialise un post Prisma en PostAvecAuteur (ISO strings + compteurs
 * optionnels + drapeaux + citation récursive).
 */
export function serialiserPost(
  post: PostPrismaAffichable,
  drapeaux?: DrapeauxPost
): PostAvecAuteur {
  return {
    id: post.id,
    contenu: post.contenu,
    createdAt: post.createdAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    auteur: {
      id: post.auteur.id,
      email: "", // email non exposé dans les posts
      pseudo: post.auteur.pseudo,
      prenoms: post.auteur.prenoms,
      nom: post.auteur.nom,
      imageProfil: post.auteur.imageProfil,
      couleur: post.auteur.couleur,
      initiales: post.auteur.initiales,
      bio: null,
      createdAt: post.createdAt.toISOString(),
    },
    medias: post.medias.map((m) => ({
      id: m.id,
      url: m.url,
      ordre: m.ordre,
      largeur: m.largeur,
      hauteur: m.hauteur,
    })),
    // Compteurs : présents si la requête les a demandés (include _count),
    // sinon absents — le client écrit `post.nbLikes ?? 0`.
    nbLikes: post._count?.likes,
    nbCommentaires: post._count?.commentaires,
    nbRepartages: post._count?.repartages,
    // ⚡(v2.13) — le compteur de « je n'aime pas » (pouce bas, façon YouTube)
    nbDesaimes: post._count?.desaimes,
    // ⚡(v2.8) — compteur de vues (colonne dénormalisée du Post ; le registre
    // VuePost ne sert qu'au dédoublonnage, on ne l'envoie JAMAIS au client)
    nbVues: post.vues,
    aimeParMoi: drapeaux?.aimeParMoi,
    desaimeParMoi: drapeaux?.desaimeParMoi,
    repartageParMoi: drapeaux?.repartageParMoi,
    // Citation — ⚡(v2.8) : TROIS cas désormais bien distincts :
    //   objet      → le post cité existe (rendu récursif)
    //   null       → CE post EST une citation dont l'original a été SUPPRIMÉ
    //                (citePostId rempli + relation citePost = null → SetNull)
    //   undefined  → CE post n'est PAS une citation (citePostId null), ou
    //                la requête n'a pas chargé la relation.
    //   ⚠️ AVANT (v2.4→v2.7) : les deux derniers cas renvoyaient TOUS LES
    //   DEUX null → la carte affichait « Cette publication cite un post
    //   qui n'existe plus » sous CHAQUE post sans citation (bug visible
    //   sur le feed ET le profil, y compris en ligne).
    citePost: post.citePost
      ? serialiserPost(post.citePost)
      : post.citePostId != null
        ? null
        : undefined,
  };
}
