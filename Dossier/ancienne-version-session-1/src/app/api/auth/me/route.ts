// ============================================================================
//  API ROUTE : /api/auth/me
// ----------------------------------------------------------------------------
//  GET : renvoie l'utilisateur actuellement connecté (lu depuis le cookie JWT).
//  Utile pour que le client connaisse l'utilisateur courant au chargement.
//
//  Réussite (200) : { ok: true, donnees: { utilisateur } }
//  Non connecté (200) : { ok: true, donnees: { utilisateur: null } }
//                     ↑ on ne renvoie pas 401 pour éviter des logs bruyants
// ============================================================================

import { NextResponse } from "next/server";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi, UtilisateurPublic } from "@/types";

export async function GET() {
  const utilisateur = await obtenirUtilisateurCourant();

  // Si pas connecté, on renvoie quand même 200 avec utilisateur: null
  // (c'est plus simple à gérer côté client)
  if (!utilisateur) {
    return NextResponse.json<ReponseApi<{ utilisateur: null }>>(
      { ok: true, donnees: { utilisateur: null } },
      { status: 200 }
    );
  }

  // Convertir vers le type public (sans mot de passe, avec dates en ISO)
  const utilisateurPublic: UtilisateurPublic = {
    id: utilisateur.id,
    email: utilisateur.email,
    pseudo: utilisateur.pseudo,
    prenoms: utilisateur.prenoms,
    nom: utilisateur.nom,
    imageProfil: utilisateur.imageProfil,
    couleur: utilisateur.couleur,
    initiales: utilisateur.initiales,
    bio: utilisateur.bio,
    createdAt: utilisateur.createdAt.toISOString(),
  };

  return NextResponse.json<ReponseApi<{ utilisateur: UtilisateurPublic }>>(
    { ok: true, donnees: { utilisateur: utilisateurPublic } },
    { status: 200 }
  );
}
