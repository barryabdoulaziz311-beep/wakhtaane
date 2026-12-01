// ============================================================================
//  API : /api/posts/[id]/commentaires — lire / écrire les commentaires
// ----------------------------------------------------------------------------
//  GET  → liste des commentaires du post (du plus ancien au plus récent),
//         AVEC la structure des réponses : chaque commentaire porte son
//         repondAId (null = racine) et le pseudo de l'auteur du parent.
//         C'est le CLIENT qui construit l'arbre (racines + réponses).
//
//  POST → publier un commentaire OU UNE RÉPONSE à un commentaire.
//         Corps : { contenu: string, repondAId?: string | null }
//
//  RÈGLE D'APLATISSEMENT (façon X) : si on répond à une RÉPONSE, la réponse
//  se range quand même sous la RACINE du fil. Concrètement, si le parent
//  visé a lui-même un repondAId, on remonte au parent du parent.
//  → le fil ne fait JAMAIS plus d'un niveau de profondeur.
//
//  RÉPONSE GET  (200) : { ok: true, donnees: { commentaires: [...], total } }
//  RÉPONSE POST (201) : { ok: true, message: "Commentaire publié",
//                         donnees: { commentaire, nbCommentaires } }
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi, CommentaireAvecAuteur } from "@/types";

// Champs publics d'un auteur — identique partout (jamais de motDePasse !)
const CHAMPS_AUTEUR = {
  id: true, pseudo: true, prenoms: true, nom: true,
  couleur: true, initiales: true, imageProfil: true,
} as const;

// ----------------------------------------------------------------------------
//  Sérialisation : Commentaire Prisma (avec Dates) → CommentaireAvecAuteur
//  (ISO strings), réutilisée par GET et POST pour un format identique.
// ----------------------------------------------------------------------------
function serialiserCommentaire(
  c: {
    id: string;
    contenu: string;
    createdAt: Date;
    updatedAt: Date;
    repondAId: string | null;
    auteur: {
      id: string; pseudo: string; prenoms: string; nom: string | null;
      couleur: string; initiales: string; imageProfil: string | null;
    };
    repondA: { auteur: { pseudo: string } } | null;
  }
): CommentaireAvecAuteur {
  return {
    id: c.id,
    contenu: c.contenu,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
    repondAId: c.repondAId,
    // Pseudo de l'auteur du PARENT (pour l'étiquette « En réponse à @x »),
    // null pour une racine — c'est tout ce dont le client a besoin.
    repondAAuteurPseudo: c.repondA?.auteur.pseudo ?? null,
    auteur: {
      id: c.auteur.id,
      email: "", // pas d'email exposé dans les commentaires
      pseudo: c.auteur.pseudo,
      prenoms: c.auteur.prenoms,
      nom: c.auteur.nom,
      imageProfil: c.auteur.imageProfil,
      couleur: c.auteur.couleur,
      initiales: c.auteur.initiales,
      bio: null,
      createdAt: c.createdAt.toISOString(),
    },
  };
}

// ----------------------------------------------------------------------------
//  GET — la liste des commentaires d'un post
// ----------------------------------------------------------------------------
export async function GET(
  _requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. L'ID du post depuis l'URL
    const { id } = await params;

    // 2. Le post existe ? (sinon : commentaires d'un fantôme...)
    const post = await db.post.findUnique({ where: { id }, select: { id: true } });
    if (!post) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Publication introuvable" },
        { status: 404 }
      );
    }

    // 3. Chargement des commentaires avec leur auteur ET le parent
    //    (pour repondAAuteurPseudo). orderBy createdAt asc → le plus ancien
    //    EN HAUT, ordre naturel d'une conversation (comme les threads de X).
    const commentaires = await db.commentaire.findMany({
      where: { postId: id },
      orderBy: { createdAt: "asc" },
      include: {
        auteur: { select: CHAMPS_AUTEUR },
        repondA: { select: { auteur: { select: { pseudo: true } } } },
      },
    });

    // 4. Sérialisation : Dates → ISO strings (obligatoire avant JSON)
    const commentairesSerialises = commentaires.map(serialiserCommentaire);

    return NextResponse.json<ReponseApi<{ commentaires: CommentaireAvecAuteur[]; total: number }>>(
      { ok: true, donnees: { commentaires: commentairesSerialises, total: commentairesSerialises.length } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/posts/[id]/commentaires :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------------
//  POST — publier un commentaire (ou une réponse à un commentaire)
// ----------------------------------------------------------------------------
export async function POST(
  requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. L'ID du post depuis l'URL
    const { id } = await params;

    // 2. Authentification (commenter exige d'être connecté)
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour commenter" },
        { status: 401 }
      );
    }

    // 3. Le post existe ?
    const post = await db.post.findUnique({ where: { id }, select: { id: true } });
    if (!post) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Publication introuvable" },
        { status: 404 }
      );
    }

    // 4. Lecture du corps : { contenu, repondAId? }
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Corps de requête invalide" },
        { status: 400 }
      );
    }
    const { contenu, repondAId } = corps as {
      contenu?: string;
      repondAId?: string | null;
    };

    // 5. Validation : contenu requis (trim), 1..500 caractères
    const contenuTrim = contenu?.trim() ?? "";
    if (contenuTrim.length === 0) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { contenu: "Ton commentaire est vide" } },
        { status: 400 }
      );
    }
    if (contenuTrim.length > 500) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { contenu: "Le commentaire ne doit pas dépasser 500 caractères" } },
        { status: 400 }
      );
    }

    // 6. Le commentaire parent (si on répond à un commentaire)
    //    Deux vérifications indispensables :
    //      a) il appartient bien AU MÊME POST (sinon n'importe quel id
    //         suffirait à greffer un commentaire sur un autre fil !)
    //      b) aplatissage : si le parent est lui-même une réponse, on remonte
    //         à sa racine → le fil reste à 1 niveau de profondeur.
    let parentFinalId: string | null = null;
    if (repondAId) {
      const parent = await db.commentaire.findUnique({
        where: { id: repondAId },
        select: { id: true, postId: true, repondAId: true },
      });

      if (!parent || parent.postId !== id) {
        return NextResponse.json<ReponseApi>(
          { ok: false, erreurs: { repondAId: "Le commentaire auquel tu réponds est introuvable" } },
          { status: 404 }
        );
      }

      // Aplatissage : réponse à une réponse → réponse à la RACINE
      parentFinalId = parent.repondAId ?? parent.id;
    }

    // 7. Création (repondAId: null pour une racine) + rechargement complet
    //    de l'auteur et du parent, pour renvoyer le commentaire AU MÊME
    //    format que le GET (le client n'a qu'un seul type à gérer !).
    const commentaireCree = await db.commentaire.create({
      data: {
        contenu: contenuTrim,
        postId: id,
        auteurId: utilisateur.id,
        repondAId: parentFinalId,
      },
      include: {
        auteur: { select: CHAMPS_AUTEUR },
        repondA: { select: { auteur: { select: { pseudo: true } } } },
      },
    });

    // 8. Sérialisation + compteur total recalculé depuis la BDD
    //    (le client met à jour son compteur avec la vérité serveur).
    const commentaireSerialise = serialiserCommentaire(commentaireCree);
    const nbCommentaires = await db.commentaire.count({ where: { postId: id } });

    return NextResponse.json<ReponseApi<{
      commentaire: CommentaireAvecAuteur;
      nbCommentaires: number;
    }>>(
      {
        ok: true,
        message: parentFinalId ? "Réponse publiée" : "Commentaire publié",
        donnees: { commentaire: commentaireSerialise, nbCommentaires },
      },
      { status: 201 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/posts/[id]/commentaires :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
