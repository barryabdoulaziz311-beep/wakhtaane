// ============================================================================
//  API : /api/posts/[id]/repartager — repost SANS texte (retweet simple)
// ----------------------------------------------------------------------------
//  POST   → repartager (crée une ligne Repost)
//  DELETE → annuler le repost
//
//  RAPPEL DU DESIGN (voir schema.prisma) :
//   - Repost SANS texte  →  une ligne dans la table Repost (cette route)
//   - Repost AVEC texte  →  un NOUVEAU Post avec citePostId rempli
//                           (route /api/posts POST + bouton « Citer »)
//
//  Même squelette que /aimer (auth → 404 → doublon → action → compteurs →
//  réponse), avec UNE différence notable : Repost garde createdAt, car si
//  on affiche un jour les reposts dans le fil, leur ordre dépend de la date
//  du REPOST, pas de la date du post d'origine.
//
//  RÉPONSE (200) : { ok: true, donnees: { repartageParMoi: boolean, nbRepartages: number } }
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
// ⚡(v2.13) — pour prévenir l'auteur du repost
import { creerNotification } from "@/lib/notifications";
import type { ReponseApi } from "@/types";

// ----------------------------------------------------------------------------
//  POST — repartager sans texte
// ----------------------------------------------------------------------------
export async function POST(
  _requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. L'ID du post depuis l'URL
    const { id } = await params;

    // 2. Authentification : repartager exige d'être connecté
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour repartager" },
        { status: 401 }
      );
    }

    // 3. Le post existe ?
    //    ⚡(v2.13) — on charge son auteur : destinataire de la notif.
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

    // 4. Déjà repartagé ? (findUnique sur la clé composée)
    //    Idempotence comme pour le like : re-cliquer n'est pas une erreur,
    //    juste un no-op. L'UI optimiste ne doit pas crasher si deux clics
    //    arrivent au serveur en même temps.
    const existant = await db.repost.findUnique({
      where: {
        postId_utilisateurId: { postId: id, utilisateurId: utilisateur.id },
      },
    });

    if (!existant) {
      // 5. Création du repost — 1 ligne de liaison, rien de plus
      await db.repost.create({
        data: { postId: id, utilisateurId: utilisateur.id },
      });

      // ⚡(v2.13) — NOTIFICATION « X a repartagé ta publication »
      // (uniquement à la première fois — pas de spam au re-clic)
      await creerNotification({
        type: "repost",
        destinataireId: post.auteurId,
        acteurId: utilisateur.id,
        postId: id,
      });
    }

    // 6. Compteur recalculé DEPUIS LA BDD (source de vérité)
    const nbRepartages = await db.repost.count({ where: { postId: id } });

    return NextResponse.json<ReponseApi<{ repartageParMoi: boolean; nbRepartages: number }>>(
      { ok: true, donnees: { repartageParMoi: true, nbRepartages } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/posts/[id]/repartager :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------------
//  DELETE — annuler un repost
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
        { ok: false, message: "Connecte-toi pour annuler un repost" },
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

    // Idempotence : on supprime S'IL EXISTE (sinon pas d'erreur non plus)
    await db.repost.deleteMany({
      where: { postId: id, utilisateurId: utilisateur.id },
    });

    const nbRepartages = await db.repost.count({ where: { postId: id } });

    return NextResponse.json<ReponseApi<{ repartageParMoi: boolean; nbRepartages: number }>>(
      { ok: true, donnees: { repartageParMoi: false, nbRepartages } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur DELETE /api/posts/[id]/repartager :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
