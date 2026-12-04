// ============================================================================
//  ⚡(v2.13) API : /api/notifications/lecture — « j'ai vu, merci »
// ----------------------------------------------------------------------------
//  POST → marque TOUTES mes notifications non lues comme lues.
//         Réponse : { ok: true, donnees: { marquees: number } }
//
//  Pourquoi TOUTES d'un coup (et pas une par une) ? C'est le comportement
//  de X : ouvrir la page/le panneau = tout est vu. Simple, et ça évite au
//  client de deviner quelles lignes ont défilé à l'écran. Si un jour tu
//  veux du notification-par-notification, ajoute un PATCH avec l'id.
//
//  updateMany : une SEULE requête SQL pour n lignes — pas une boucle
//  d'updates. C'est exactement pour ça que Prisma l'expose.
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi } from "@/types";

export async function POST() {
  try {
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour gérer tes notifications" },
        { status: 401 }
      );
    }

    // uniquement les MIENNES non lues → lu: true. Les déjà lues ne sont
    // pas retouchées (et les notifications des autres sont introuvables :
    // le where filtre sur destinataireId).
    const resultat = await db.notification.updateMany({
      where: { destinataireId: utilisateur.id, lu: false },
      data: { lu: true },
    });

    return NextResponse.json<ReponseApi<{ marquees: number }>>(
      { ok: true, donnees: { marquees: resultat.count } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/notifications/lecture :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
