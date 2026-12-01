// ============================================================================
//  API ROUTE : /api/auth/inscription
// ----------------------------------------------------------------------------
//  POST : crée un nouveau compte utilisateur.
//
//  Corps JSON attendu :
//    { email, pseudo, prenoms, nom?, motDePasse }
//
//  Réussite (200) :
//    { ok: true, message, donnees: { utilisateur } }
//    + pose le cookie d'auth (connexion automatique)
//
//  Échec (400) :
//    { ok: false, erreurs: { champ: message } }
//    ou { ok: false, message: "..." }
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  hashMotDePasse,
  creerJeton,
  definirCookieAuth,
} from "@/lib/auth";
import type { ReponseApi, UtilisateurPublic } from "@/types";

// Helper pour calculer les initiales (ex: "Awa Diop" → "AD")
function calculerInitiales(prenoms: string, nom?: string | null): string {
  const parties = [prenoms, nom].filter(Boolean).join(" ").trim().split(/\s+/);
  const initiales = parties
    .slice(0, 3) // on prend au max 3 parties
    .map((p) => p.charAt(0).toUpperCase())
    .join("");
  return initiales || "??";
}

export async function POST(requete: Request) {
  try {
    // 1. Lire et valider le corps de la requête
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        {ok: false, message: "Wakhâane - Corps de requête invalide"},
        {status: 400}
      );
    }

    // on utilise le type assertion pour indiquer que corps est de type { email?: string; pseudo?: string; prenoms?: string; nom?: string; motDePasse?: string }
    // on convertit les champs en chaînes de caractères pour éviter les erreurs de type
    const { email, pseudo, prenoms, nom, motDePasse } = corps as {
      email?: string;
      pseudo?: string;
      prenoms?: string;
      nom?: string;
      motDePasse?: string;
    };

    // 2. Validation champ par champ (on accumule les erreurs)
    const erreurs: Record<string, string> = {};

    if (!email || !email.includes("@")) {
      erreurs.email = "Email invalide";
    }
    if (!pseudo || pseudo.length < 3) {
      erreurs.pseudo = "Le pseudo doit faire au moins 3 caractères";
    } else if (!/^[a-zA-Z0-9_]+$/.test(pseudo)) {
      erreurs.pseudo = "Le pseudo ne peut contenir que lettres, chiffres et _";
    }
    if (!prenoms || prenoms.trim().length < 2) {
      erreurs.prenoms = "Le prénom est requis";
    }
    if (!motDePasse || motDePasse.length < 6) {
      erreurs.motDePasse = "Le mot de passe doit faire au moins 6 caractères";
    }

    if (Object.keys(erreurs).length > 0) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs },
        { status: 400 }
      );
    }

    // 3. Vérifier l'unicité de l'email et du pseudo
    const existant = await db.utilisateur.findFirst({
      where: {
        OR: [{email: email!}, {pseudo: pseudo!}],
      },
      select: { email: true, pseudo: true},
    });
    if (existant) {
      const erreurs2: Record<string, string> = {};
      if (existant.email === email) {
        erreurs2.email = "Cet email est déjà utilisé";
      }
      if (existant.pseudo === pseudo) erreurs2.pseudo = "Ce pseudo est déjà pris";
        return NextResponse.json<ReponseApi>(
          { ok: false, erreurs: erreurs2 },
            { status: 400 }
        );
    }
    
    // 4. Hacher le mot de passe (JAMAIS en clair en BDD)
    const motDePasseHashe = await hashMotDePasse(motDePasse!);

    // 5. Créer l'utilisateur dans la BDD
    const nouvelUtilisateur = await db.utilisateur.create({
      data: {
        email: email!.toLowerCase(),
        pseudo: pseudo!,
        prenoms: prenoms!.trim(),
        nom: nom?.trim() || null,
        motDePasse: motDePasseHashe,
        initiales: calculerInitiales(prenoms!, nom),
      },
    });

    // 6. Créer le JWT et préparer la réponse
    const jeton = creerJeton({
      id: nouvelUtilisateur.id,
      pseudo: nouvelUtilisateur.pseudo,
    });

    // Construire la réponse JSON
    const reponse = NextResponse.json<ReponseApi<{utilisateur: UtilisateurPublic }>>(

      {
        ok: true,
        message: "Compte créé avec succès",
        donnees: {
          utilisateur: {
            id: nouvelUtilisateur.id,
            email: nouvelUtilisateur.email,
            pseudo: nouvelUtilisateur.pseudo,
            prenoms: nouvelUtilisateur.prenoms,
            nom: nouvelUtilisateur.nom,
            imageProfil: nouvelUtilisateur.imageProfil,
            couleur: nouvelUtilisateur.couleur,
            initiales: nouvelUtilisateur.initiales,
            bio: nouvelUtilisateur.bio,
            createdAt: nouvelUtilisateur.createdAt.toISOString(),
          },
        },
      },

      {status: 200}

    );

    // 7. Poser le cookie d'auth (connexion auto après inscription)
    await definirCookieAuth(reponse, jeton)

    return reponse;
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur inscription:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Wakhtâane - Erreur serveur lors de l'inscription" },
      { status: 500 }
    );
  }
}



