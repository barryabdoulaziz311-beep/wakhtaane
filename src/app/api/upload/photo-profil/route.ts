// ============================================================================
//  API : /api/upload/photo-profil — POST upload de la photo de profil
// ----------------------------------------------------------------------------
//  Accepte : multipart/form-data avec un champ "image" (1 seul fichier)
//  Retourne : { ok: true, donnees: { url } }
//
//  ⚡(v2.4/v2.5) — ta route (excellente base !), durcie et branchée sur la
//  lib partagée stockage-images.ts :
//   - validation par type MIME (et plus par extension du nom de fichier :
//     renommer virus.exe en virus.jpg passait l'ancien contrôle...),
//   - compression sharp (500×500 max + WebP) : une avatar de 4 Mo ne restera
//     pas 4 Mo — le feed charge l'avatar sur CHAQUE carte de post,
//   - stockage disque en dev / Cloudinary en prod (même lib que les posts),
//   - suppression de l'ancienne photo conservée (ton idée, elle était bonne :
//     on ne stocke pas dix avatars oubliés par utilisateur).
//
//  ⚙️ Différences avec /api/upload/post-images :
//  - 1 seule image (pas multiple)
//  - dimension max 500 (un avatar n'a pas besoin de 1600px)
//  - on supprime l'ancienne photo locale si elle existait
//  - on met à jour le champ imageProfil de l'utilisateur en BDD ici même
//    (l'upload EST la modification — pas besoin d'un second appel PATCH)
// ============================================================================

import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { sauvegarderImageWebp, supprimerImageLocale } from "@/lib/stockage-images";
import type { ReponseApi } from "@/types";

const MAX_TAILLE = 5 * 1024 * 1024; // 5 Mo (avant compression sharp)
const DIMENSION_MAX_AVATAR = 500;

// MIME types acceptés — même liste que les posts (le GIF animé est refusé :
// sharp le convertirait en image fixe de toute façon, autant être clair)
const TYPES_ACCEPTES: Record<string, boolean> = {
  "image/jpeg": true,
  "image/png": true,
  "image/webp": true,
};

export async function POST(requete: Request) {
  try {
    // --- 1. Authentification ---
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Tu dois être connecté" },
        { status: 401 }
      );
    }

    // --- 2. Lecture du formData (1 seul fichier attendu) ---
    const formData = await requete.formData();
    const fichier = formData.get("image");

    if (!(fichier instanceof File)) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Aucune image envoyée (champ « image » manquant ?)" },
        { status: 400 }
      );
    }

    // --- 3. Validation : type MIME (le VRAI type du fichier, pas son nom) ---
    if (!TYPES_ACCEPTES[fichier.type]) {
      return NextResponse.json<ReponseApi>(
        {
          ok: false,
          message: `Format non supporté (${fichier.type || "inconnu"}). Formats acceptés : JPEG, PNG, WebP`,
        },
        { status: 400 }
      );
    }

    // --- 4. Validation : taille avant traitement ---
    if (fichier.size > MAX_TAILLE) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Image trop grande (max 5 Mo)" },
        { status: 400 }
      );
    }

    // --- 5. Traitement + stockage via la lib partagée ---
    // Identifiant lisible : l'id utilisateur + horodatage (on voit d'un coup
    // d'œil à qui appartient le fichier dans /uploads/avatars/)
    const identifiant = `${utilisateur.id}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;

    const resultat = await sauvegarderImageWebp(
      Buffer.from(await fichier.arrayBuffer()),
      "avatars",
      DIMENSION_MAX_AVATAR,
      identifiant
    );

    // --- 6. Ménage : supprimer l'ancienne photo LOCALE s'il y en avait une
    //     (les URLs Cloudinary sont ignorées — voir stockage-images.ts) ---
    await supprimerImageLocale(utilisateur.imageProfil);

    // --- 7. Mise à jour de l'utilisateur en BDD (c'est ICI que la photo
    //     « change » — le PATCH /api/utilisateurs/moi ne gère que le texte) ---
    await db.utilisateur.update({
      where: { id: utilisateur.id },
      data: { imageProfil: resultat.url },
    });

    return NextResponse.json<ReponseApi<{ url: string; largeur: number | null; hauteur: number | null }>>(
      { ok: true, message: "Photo de profil mise à jour", donnees: resultat },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur upload photo profil:", erreur);
    // ⚡(v2.10) — DIAGNOSTIC EN LIGNE (même raison que post-images) : le
    // message réel de l'erreur est renvoyé au client → visible dans le
    // toast, sans avoir besoin des logs Netlify. Jamais de secret dedans.
    const detail = erreur instanceof Error ? erreur.message : String(erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: `Erreur lors de l'upload — ${detail}` },
      { status: 500 }
    );
  }
}
