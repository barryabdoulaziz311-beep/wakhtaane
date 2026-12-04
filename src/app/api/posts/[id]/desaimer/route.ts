// ============================================================================
//  ⚡(v2.13) API : /api/posts/[id]/desaimer — « je n'aime pas » / annuler
// ----------------------------------------------------------------------------
//  POST   → déteste le post (crée une ligne dans la table Desaime)
//  DELETE → annuler le « je n'aime pas » (supprime la ligne)
//
//  Regarde bien : c'est le MÊME squelette que /aimer, ligne pour ligne —
//  auth → 404 → existence → action idempotente → exclusion mutuelle →
//  compteurs → réponse. La route de référence, tu la connais déjà ; ici,
//  seuls le modèle (desaime au lieu de like) et l'absence de notification
//  changent.
//
//  POURQUOI PAS DE NOTIFICATION pour un « je n'aime pas » ? Choix d'UX
//  assumé (et c'est celui de toutes les grandes plateformes) : on prévient
//  quelqu'un des interactions positives — on ne lui ENVOIE PAS un « X
//  n'aime pas ce que tu as publié ». On garde l'info pour les statistiques
//  de l'auteur (le compteur s'affiche sous le post), pas pour la cloche.
//
//  RÉPONSE (200) : { ok: true, donnees: {
//      aimeParMoi, desaimeParMoi, nbLikes, nbDesaimes } }
//  (Même forme que /aimer : le hook client n'a qu'un seul type de réponse
//   à comprendre pour les deux boutons.)
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi } from "@/types";

interface DonneesReaction {
  aimeParMoi: boolean;
  desaimeParMoi: boolean;
  nbLikes: number;
  nbDesaimes: number;
}

// ----------------------------------------------------------------------------
//  POST — « je n'aime pas » le post
// ----------------------------------------------------------------------------
export async function POST(
  _requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. L'ID du post depuis l'URL
    const { id } = await params;

    // 2. Authentification : déliker exige d'être connecté
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour réagir à une publication" },
        { status: 401 }
      );
    }

    // 3. Le post existe ?
    const post = await db.post.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!post) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Publication introuvable" },
        { status: 404 }
      );
    }

    // 4. Déjà détesté ? (idempotence, comme le like : re-cliquer = no-op)
    const existant = await db.desaime.findUnique({
      where: {
        postId_utilisateurId: { postId: id, utilisateurId: utilisateur.id },
      },
    });
    if (!existant) {
      // 5. Création du délike
      await db.desaime.create({
        data: { postId: id, utilisateurId: utilisateur.id },
      });

      // 6. ⚡(v2.13) EXCLUSION MUTUELLE — le pendant de celle de /aimer :
      //    déliker retire le like éventuel. Un utilisateur = UN seul des
      //    trois états (neutre / j'aime / je n'aime pas), jamais deux.
      await db.like.deleteMany({
        where: { postId: id, utilisateurId: utilisateur.id },
      });

      // Pas de creerNotification ici — voir le bandeau du fichier.
    }

    // 7. Les DEUX compteurs, recalculés depuis la BDD
    const [nbLikes, nbDesaimes] = await Promise.all([
      db.like.count({ where: { postId: id } }),
      db.desaime.count({ where: { postId: id } }),
    ]);

    return NextResponse.json<ReponseApi<DonneesReaction>>(
      { ok: true, donnees: { aimeParMoi: false, desaimeParMoi: true, nbLikes, nbDesaimes } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/posts/[id]/desaimer :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------------
//  DELETE — annuler le « je n'aime pas » (retour à l'état neutre)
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
        { ok: false, message: "Connecte-toi pour annuler ta réaction" },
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

    // Idempotence : on supprime S'IL EXISTE
    await db.desaime.deleteMany({
      where: { postId: id, utilisateurId: utilisateur.id },
    });

    const [nbLikes, nbDesaimes] = await Promise.all([
      db.like.count({ where: { postId: id } }),
      db.desaime.count({ where: { postId: id } }),
    ]);

    return NextResponse.json<ReponseApi<DonneesReaction>>(
      { ok: true, donnees: { aimeParMoi: false, desaimeParMoi: false, nbLikes, nbDesaimes } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur DELETE /api/posts/[id]/desaimer :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
