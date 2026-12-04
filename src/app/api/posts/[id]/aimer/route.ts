// ============================================================================
// // ⚡(v interract 2.2) :  API : /api/posts/[id]/aimer — liker / dé-liker un post
// ----------------------------------------------------------------------------
//  POST   → aime le post (crée une ligne dans la table Like)
//  DELETE → annule le like (supprime la ligne)
//
//  ⚠️ ROUTE DE RÉFÉRENCE : c'est la première route d'interaction qu'on
//     implémente. Commentaires et Reposts suivent EXACTEMENT le même
//     squelette (auth → 404 → existence → action → compteurs → réponse).
//     Lis-la en détail, puis inspire-toi pour /commentaires et /repartager !
//     (Et depuis la v2.13, /desaimer est sa copie quasi conforme — vas
//     voir, c'est volontairement le même squelette, encore une fois.)
//
//  ⚡(v2.13) — DEUX NOUVEAUTÉS :
//   1. EXCLUSION MUTUELLE avec le « je n'aime pas » : aimer supprime le
//      délike éventuel (façon YouTube : trois états, jamais deux à la fois).
//   2. NOTIFICATION : si c'est une PREMIÈRE fois que cet utilisateur aime
//      ce post, l'auteur reçoit « X a aimé ta publication » (sauf s'il
//      s'agit de son propre post — la règle d'or vit dans
//      src/lib/notifications.ts).
//
//  RÉPONSE (200) : { ok: true, donnees: {
//      aimeParMoi, desaimeParMoi, nbLikes, nbDesaimes } }
//  Le client reçoit la vérité BDD (compteurs exacts), même si l'UI avait
//  déjà fait une mise à jour optimiste.
//
//  DÉTAIL PRISMA — la clé primaire composée @@id([postId, utilisateurId])
//  du modèle Like donne un where SPÉCIAL : findUnique({ where: {
//    postId_utilisateurId: { postId: "...", utilisateurId: "..." } } })
//  (nommage : les champs de la clé, joints par des underscores).
//  « Un couple (post, utilisateur) unique » est garanti par la BDD elle-même.
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
// ⚡(v2.13) — le seul endroit qui sait écrire une notification
import { creerNotification } from "@/lib/notifications";
import type { ReponseApi } from "@/types";

// La réponse complète de POST/DELETE : les DEUX réactions + les DEUX
// compteurs. Pourquoi tout renvoyer ? Parce que liker peut CHANGER l'état
// du délike (exclusion mutuelle) : le client doit pouvoir tout resynchroniser
// d'un coup, sans deviner.
interface DonneesReaction {
  aimeParMoi: boolean;
  desaimeParMoi: boolean;
  nbLikes: number;
  nbDesaimes: number;
}

// ----------------------------------------------------------------------------
//  POST — aimer le post
// ----------------------------------------------------------------------------
export async function POST(_requete: Request, {params}: {params: Promise<{id: string}> }) {
  try {
    //1. Récupérer l'ID du post depuis l'URL
    const {id} = await params;

    // Authentification : aimer exige d'être connecté
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour aimer une publication" },
        { status: 401 }
      );
    }

    // 🛠 v2.4 — garde-fou RÉTABLI : le post existe-t-il ?
    //    (Sans cette vérification, liker un id inexistant fait échouer la
    //     création de la ligne avec une erreur de clé étrangère → 500 opaque.
    //     Un 404 clair, c'est mieux pour le client ET pour les logs.)
    //    ⚡(v2.13) — on charge AUSSI l'auteur : c'est lui le destinataire de
    //    la notification (une seule requête au lieu de deux).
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

    // 4. Déjà aimé ? (findUnique sur la clé composée)
    //    On répond « ok » quand même (IDEMPOTENCE) : re-liker n'est pas une
    //    erreur, c'est juste un no-op. L'UI optimiste ne doit pas crasher
    //    si deux clics arrivent au serveur en même temps.
    //    nouveauLike = false → pas de notification non plus (sinon re-cliquer
    //    spammerait l'auteur — on ne notifie que la PREMIÈRE fois).
    const existant = await db.like.findUnique({
      where: {
        postId_utilisateurId: {postId: id, utilisateurId: utilisateur.id},
      },
    });
    let nouveauLike = false;
    if (!existant) {
      //5. Création du like - ligne de liaison, rien de plus
      await db.like.create({
        data:{postId: id, utilisateurId: utilisateur.id},
      });
      nouveauLike = true;

      // ⚡(v2.13) — EXCLUSION MUTUELLE : un délike traînait ? Il disparaît.
      // (YouTube : cliquer « j'aime » alors que « je n'aime pas » était
      //  actif retire le pouce bas. C'est exactement ça.)
      await db.desaime.deleteMany({
        where: { postId: id, utilisateurId: utilisateur.id },
      });

      // ⚡(v2.13) — NOTIFICATION « X a aimé ta publication » (uniquement à
      // la création ; creerNotification ignore silencieusement l'auto-like)
      await creerNotification({
        type: "like",
        destinataireId: post.auteurId,
        acteurId: utilisateur.id,
        postId: id,
      });
    }

    // 6. Compteurs recalculés DEPUIS LA BDD (source de vérité) — ⚡(v2.13) :
    //    les DEUX compteurs, pour que le client resynchronise tout.
    const [nbLikes, nbDesaimes] = await Promise.all([
      db.like.count({where: {postId: id}}),
      db.desaime.count({where: {postId: id}}),
    ]);

    return NextResponse.json<ReponseApi<DonneesReaction>>(
      { ok: true, donnees: { aimeParMoi: true, desaimeParMoi: false, nbLikes, nbDesaimes } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/posts/[id]/aimer :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}


// ----------------------------------------------------------------------------
//  DELETE — annuler le like
// ----------------------------------------------------------------------------
export async function DELETE(
  _requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour annuler un like" },
        { status: 401 }
      );
    }

    const post = await db.post.findUnique({ where: { id }, select: { id: true } });
    if (!post) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Publication introuvable" },
        { status: 404 }
      );
    }

    // Idempotence : on supprime S'IL EXISTE (sinon, pas d'erreur non plus)
    await db.like.deleteMany({
      where: { postId: id, utilisateurId: utilisateur.id },
    });

    // ⚡(v2.13) — on renvoie aussi le compteur de délikes : le client garde
    // une seule « vérité serveur » pour les deux boutons.
    const [nbLikes, nbDesaimes] = await Promise.all([
      db.like.count({ where: { postId: id } }),
      db.desaime.count({ where: { postId: id } }),
    ]);

    return NextResponse.json<ReponseApi<DonneesReaction>>(
      { ok: true, donnees: { aimeParMoi: false, desaimeParMoi: false, nbLikes, nbDesaimes } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur DELETE /api/posts/[id]/aimer :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
