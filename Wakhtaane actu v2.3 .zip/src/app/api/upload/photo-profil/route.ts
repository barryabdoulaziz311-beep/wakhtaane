// ============================================================================
//  API : /api/upload/photo-profil — POST upload de la photo de profil
// ----------------------------------------------------------------------------
//  Accepte : multipart/form-data avec un champ "image" (1 fichier)
//  Retourne : { ok: true, donnees: { url } }
//
//  ⚙️ Différences avec /api/upload/post-images :
//  - 1 seule image (pas multiple)
//  - On supprime l'ancienne photo si elle existait (pour ne pas accumuler)
//  - On met à jour le champ imageProfil de l'utilisateur en BDD
//  - Le nom du fichier utilise l'ID utilisateur pour l'identifier
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi } from "@/types";
import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";

const MAX_TAILLE = 5 * 1024 * 1024; // 5 MB
const EXTENSIONS_AUTORISEES = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

export async function POST(requete: Request) {
  try {
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Tu dois être connecté" },
        { status: 401 }
      );
    }

    // Lecture du formData (1 seul fichier attendu)
    const formData = await requete.formData();
    const fichier = formData.get("image") as File | null;

    if (!fichier) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Aucune image envoyée" },
        { status: 400 }
      );
    }

    // Validation du format
    const nom = fichier.name.toLowerCase();
    const ext = path.extname(nom);
    if (!EXTENSIONS_AUTORISEES.includes(ext)) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: `Format ${ext} non autorisé. Utilise JPG, PNG, WEBP ou GIF.` },
        { status: 400 }
      );
    }

    // Validation de la taille
    if (fichier.size > MAX_TAILLE) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Image trop grande (max 5 MB)" },
        { status: 400 }
      );
    }

    // Créer le dossier public/uploads/avatars/ s'il n'existe pas
    const dossierAvatars = path.join(process.cwd(), "public", "uploads", "avatars");
    // recursive: true, crée aussi les dossiers parents si besoin
    await mkdir(dossierAvatars, { recursive: true });

    // Supprimer l'ancienne photo de profil si elle existait
    // (pour ne pas accumuler les fichiers inutiles sur le disque)
    if (utilisateur.imageProfil) {
      const ancienChemin = path.join(process.cwd(), "public", utilisateur.imageProfil);
      try {
        await unlink(ancienChemin);
      } catch {
        // Si le fichier n'existe pas (peut arriver après migration), on ignore
      }
    }

    // Sauvegarder la nouvelle photo
    // Nom : {idUtilisateur}-{timestamp}.ext
    const nomUnique = `${utilisateur.id}-${Date.now()}${ext}`;
    const cheminComplet = path.join(dossierAvatars, nomUnique);

    const bytes = await fichier.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(cheminComplet, buffer);

    // URL publique
    const url = `/uploads/avatars/${nomUnique}`;

    // Mettre à jour l'utilisateur en BDD
    await db.utilisateur.update({
      where: { id: utilisateur.id },
      data: { imageProfil: url },
    });

    return NextResponse.json<ReponseApi<{ url: string }>>(
      { ok: true, message: "Photo de profil mise à jour", donnees: { url } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur upload photo profil:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur lors de l'upload" },
      { status: 500 }
    );
  }
}
