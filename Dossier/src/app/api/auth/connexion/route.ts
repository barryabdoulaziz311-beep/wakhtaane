// ============================================================================
//  API ROUTE : /api/auth/connexion
// ----------------------------------------------------------------------------
//  POST : connecte un utilisateur existant.
//
//  Corps JSON attendu :
//    { identifiant, motDePasse }
//    où identifiant = email OU pseudo (on accepte les deux)
//
//  Réussite (200) : pose le cookie + renvoie l'utilisateur
//  Échec (401) : identifiants invalides
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  verifierMotDePasse,
  creerJeton,
  definirCookieAuth,
} from "@/lib/auth";
import type { ReponseApi, UtilisateurPublic } from "@/types";



export async function POST(requete: Request) {
  try {
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Corps de requête invalide" },
        { status: 400 }
      );
    }

    const { identifiant, motDePasse } = corps as { //L'identifiant peut-etre email ou @pseudo selon ce que le user a renseigné
      identifiant?: string;
      motDePasse?: string;
    };

    if (!identifiant || !motDePasse) {
      return NextResponse.json<ReponseApi>(
        {
          ok: false,
          message: "Identifiant et mot de passe requis",
        },
        { status: 400 }
      );
    }

    // 1. Chercher l'utilisateur par email OU pseudo
    //    (on accepte les deux pour la connexion, c'est plus souple pour l'user)
    const utilisateur = await db.utilisateur.findFirst({
      where: {
        OR: [
          { email: identifiant.toLowerCase() }, //Si l'email ne matche pas...
          { pseudo: identifiant }, //... on tente avec les @pseudo
        ],
      },
    });

    // ⚠️  On renvoie le même message que l'utilisateur existe ou non, pour
    //     ne pas révéler qu'un email est enregistré (protection énumération).
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Identifiants invalides" },
        { status: 401 }
      );
    }

    // 2. Vérifier le mot de passe
    const motDePasseOk = await verifierMotDePasse(
      motDePasse,
      utilisateur.motDePasse
    );

    if (!motDePasseOk) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Identifiants invalides" },
        { status: 401 }
      );
    }

    // 3. Créer le JWT
    const jeton = creerJeton({
      id: utilisateur.id,
      pseudo: utilisateur.pseudo,
    });

    // 4. Réponse + cookie
    const reponse = NextResponse.json<ReponseApi<{ utilisateur: UtilisateurPublic }>>(
      {
        ok: true,
        message: "Connexion réussie",
        donnees: {
          utilisateur: {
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
          },
        },
      },
      { status: 200 }
    );

    await definirCookieAuth(reponse, jeton);
    return reponse;
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur connexion:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur lors de la connexion" },
      { status: 500 }
    );
  }
}
