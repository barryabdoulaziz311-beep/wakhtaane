// ============================================================================
// // ⚡(v interract 2.2) :  API : /api/posts/[id]/aimer — liker / dé-liker un post
// ----------------------------------------------------------------------------
//  POST   → aime le post (crée une ligne dans la table Like)
//  DELETE → annule le like (supprime la ligne)
//
//  ⚠️ ROUTE DE RÉFÉRENCE : c'est la première route d'interaction qu'on
//     implémente. Commentaires et Reposts suivront EXACTEMENT le même
//     squelette (auth → 404 → existence → action → compteurs → réponse).
//     Lis-la en détail, puis inspire-toi pour /commentaires et /repartager !
//
//  RÉPONSE (200) : { ok: true, donnees: { aimeParMoi: boolean, nbLikes: number } }
//  Le client reçoit la vérité BDD (compteur exact), même si l'UI avait déjà
//  fait une mise à jour optimiste.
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
import type { ReponseApi } from "@/types";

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
    const post = await db.post.findUnique({ where: { id }, select: { id: true } });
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
    const existant = await db.like.findUnique({
      where: {
        postId_utilisateurId: {postId: id, utilisateurId: utilisateur.id},
      },
    });
    if (!existant) {
      //5. Création du like - ligne de liaison, rien de plus
      await db.like.create({
        data:{postId: id, utilisateurId: utilisateur.id},
      });
    }

    // 6. Compteur recalculé DEPUIS LA BDD (source de vérité)
    const nbLikes = await db.like.count({where: {postId: id}});

    return NextResponse.json<ReponseApi<{ aimeParMoi: boolean; nbLikes: number }>>(
      { ok: true, donnees: { aimeParMoi: true, nbLikes } },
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

    const nbLikes = await db.like.count({ where: { postId: id } });

    return NextResponse.json<ReponseApi<{ aimeParMoi: boolean; nbLikes: number }>>(
      { ok: true, donnees: { aimeParMoi: false, nbLikes } },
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
