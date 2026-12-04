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
//  ⚡(v2.12) — FINI L'APLATISSEMENT CÔTÉ SERVEUR. Avant, si tu répondais à
//  une RÉPONSE (ex. la réponse d'Awa sous le commentaire de Moussa), le
//  serveur remplaçait le parent par la RACINE du fil : la BDD retenait
//  « réponse à Moussa » au lieu de « réponse à Awa » → l'étiquette
//  « en réponse à @… » affichait TOUJOURS la mauvaise personne.
//
//  Désormais le serveur enregistre le parent DIRECT (celui sur lequel tu
//  as cliqué « Répondre »), et c'est le CLIENT qui regroupe les réponses
//  sous leur racine pour l'affichage (le fil reste à 1 niveau visuel,
//  façon X) tout en affichant le VRAI destinataire. Aucun changement de
//  schéma : la colonne repondAId existait déjà, et les anciennes données
//  (aplaties vers la racine) restent compatibles — remonter la chaîne
//  s'arrête immédiatement, c'est tout.
//
//  RÉPONSE GET  (200) : { ok: true, donnees: { commentaires: [...], total } }
//  RÉPONSE POST (201) : { ok: true, message: "Commentaire publié",
//                         donnees: { commentaire, nbCommentaires } }
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
// ⚡(v2.13) — pour prévenir l'auteur du post (et celui du commentaire parent)
import { creerNotification } from "@/lib/notifications";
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
    //    ⚡(v2.13) — on charge AUSSI son auteur : c'est le premier destinataire
    //    de la notification « X a commenté ta publication ».
    const post = await db.post.findUnique({
      where: { id },
      select: { id: true, auteurId: true },
    });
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
    //      b) ⚡(v2.12) on garde le parent DIRECT (plus d'aplatissement vers
    //         la racine) : c'est lui qui donne l'étiquette « en réponse à
    //         @… » — le regroupement visuel sous la racine, lui, se fait
    //         côté client (zone-commentaires.tsx).
    let parentFinalId: string | null = null;
    // ⚡(v2.13) — l'auteur du commentaire parent, pour la DEUXIÈME
    // notification possible (« X a répondu à TON commentaire »).
    let auteurDuParent: string | null = null;
    if (repondAId) {
      const parent = await db.commentaire.findUnique({
        where: { id: repondAId },
        select: { id: true, postId: true, auteurId: true },
      });

      if (!parent || parent.postId !== id) {
        return NextResponse.json<ReponseApi>(
          { ok: false, erreurs: { repondAId: "Le commentaire auquel tu réponds est introuvable" } },
          { status: 404 }
        );
      }

      // ⚡(v2.12) — le parent DIRECT, tel quel (plus de remontée à la racine)
      parentFinalId = parent.id;
      // ⚡(v2.13)
      auteurDuParent = parent.auteurId;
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

    // 9. ⚡(v2.13) — NOTIFICATIONS (après la création : le commentaire 201
    //    est déjà en poche, une notif ratée ne doit rien casser).
    //    a) « X a commenté ta publication » → à l'AUTEUR DU POST ;
    //    b) « X a répondu à ton commentaire » → à l'AUTEUR DU PARENT,
    //       seulement si c'est une RÉPONSE et qu'il n'est pas déjà l'auteur
    //       du post (sinon il recevrait DEUX fois la même histoire).
    //    (creerNotification ignore tout seul le cas « je me réponds à
    //     moi-même » — la règle d'or.)
    await creerNotification({
      type: "commentaire",
      destinataireId: post.auteurId,
      acteurId: utilisateur.id,
      postId: id,
      commentaireId: commentaireCree.id,
    });
    if (auteurDuParent && auteurDuParent !== post.auteurId) {
      await creerNotification({
        type: "commentaire",
        destinataireId: auteurDuParent,
        acteurId: utilisateur.id,
        postId: id,
        commentaireId: commentaireCree.id,
      });
    }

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
