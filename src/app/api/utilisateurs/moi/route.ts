// ============================================================================
//  API : /api/utilisateurs/moi — PATCH modifier SON profil
// ----------------------------------------------------------------------------
//  ⚡(v2.4) — route AJOUTÉE.
//
//  Corps accepté : { prenoms?: string, nom?: string|null, bio?: string|null }
//   - champ absent  → conservé tel quel
//   - bio: null     → la bio est effacée (elle est optionnelle en BDD)
//
//  Pourquoi « moi » et pas /api/utilisateurs/[pseudo] avec PATCH ?
//  On ne peut modifier QUE son propre profil : la route agit donc sur
//  l'utilisateur CONNECTÉ (identifié par le cookie JWT), pas sur un pseudo
//  passé dans l'URL qu'il faudrait vérifier. Impossible par construction
//  de modifier le profil de quelqu'un d'autre. C'est le même raisonnement
//  que PATCH /api/posts/[id] : le garde-fou « est-ce bien MON post ? »
//  existe parce que l'id vient de l'URL ; ici l'id vient du JWT, le
//  garde-fou est donc implicite.
//
//  ⚠️ Le pseudo et l'email ne sont PAS modifiables ici : ce sont les
//      identifiants de la page de profil (/profil/[pseudo]) et de connexion.
//      Les rendre éditables exigerait toute une mécanique (vérification
//      d'unicité, re-connexion, mise à jour des liens...) — plus tard.
//
//  La photo de profil, elle, passe par /api/upload/photo-profil (upload
//  direct qui met déjà à jour la BDD) — ce PATCH ne gère que le texte.
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi, UtilisateurPublic } from "@/types";

// Limites de validation (mêmes esprits que le post : bornes claires et
// cohérentes avec l'UI, qui affiche le même maximum)
const MAX_PRENOMS = 50;
const MAX_NOM = 50;
const MAX_BIO = 200;

export async function PATCH(requete: Request) {
  try {
    // 1. Authentification : modifier SON profil exige d'être connecté
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour modifier ton profil" },
        { status: 401 }
      );
    }

    // 2. Lecture du corps
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Corps de requête invalide" },
        { status: 400 }
      );
    }

    const { prenoms, nom, bio } = corps as {
      prenoms?: string;
      nom?: string | null;
      bio?: string | null;
    };

    // 3. Validation champ par champ (seulement les champs FOURNIS)
    const erreurs: Record<string, string> = {};

    if (prenoms !== undefined) {
      if (typeof prenoms !== "string" || prenoms.trim().length === 0) {
        erreurs.prenoms = "Le prénom est obligatoire";
      } else if (prenoms.length > MAX_PRENOMS) {
        erreurs.prenoms = `Maximum ${MAX_PRENOMS} caractères`;
      }
    }
    if (nom !== undefined && nom !== null && typeof nom === "string" && nom.length > MAX_NOM) {
      erreurs.nom = `Maximum ${MAX_NOM} caractères`;
    }
    if (bio !== undefined && bio !== null && typeof bio === "string" && bio.length > MAX_BIO) {
      erreurs.bio = `La bio ne doit pas dépasser ${MAX_BIO} caractères`;
    }

    if (Object.keys(erreurs).length > 0) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Certains champs sont invalides", erreurs },
        { status: 400 }
      );
    }

    // 4. Mise à jour — on ne touche qu'aux champs fournis (spread conditionnel).
    //    Le reste de la ligne Utilisateur reste intact.
    const utilisateurModifie = await db.utilisateur.update({
      where: { id: utilisateur.id },
      data: {
        ...(prenoms !== undefined ? { prenoms: prenoms.trim() } : {}),
        ...(nom !== undefined ? { nom: nom === null ? null : nom.trim() || null } : {}),
        ...(bio !== undefined ? { bio: bio === null ? null : bio.trim() || null } : {}),
      },
      // Jamais motDePasse dans la réponse (ni dans aucun select d'ailleurs)
      select: {
        id: true, email: true, pseudo: true, prenoms: true, nom: true,
        imageProfil: true, couleur: true, initiales: true, bio: true, createdAt: true,
      },
    });

    // 5. Sérialisation (Date → ISO string) et réponse
    const utilisateurPublic: UtilisateurPublic = {
      ...utilisateurModifie,
      createdAt: utilisateurModifie.createdAt.toISOString(),
    };

    return NextResponse.json<ReponseApi<{ utilisateur: UtilisateurPublic }>>(
      { ok: true, message: "Profil mis à jour", donnees: { utilisateur: utilisateurPublic } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur PATCH /api/utilisateurs/moi :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
