// ============================================================================
//  API ROUTE : /api/auth/deconnexion
// ----------------------------------------------------------------------------
//  POST : déconnecte l'utilisateur courant en supprimant le cookie d'auth.
//  Pas de corps requis.
// ============================================================================

import { NextResponse } from "next/server";
import { supprimerCookieAuth } from "@/lib/auth";
import type { ReponseApi } from "@/types";

export async function POST() {
  const reponse = NextResponse.json<ReponseApi>(
    { ok: true, message: "Déconnexion réussie" },
    { status: 200 }
  );

  // On détruit le cookie en le renvoyant avec Max-Age=0
  await supprimerCookieAuth(reponse);

  return reponse;
}
