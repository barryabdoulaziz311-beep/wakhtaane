// ============================================================================
//  API : /api/upload/post-images — POST upload d'images pour un post
// ----------------------------------------------------------------------------
//  Accepte : multipart/form-data avec un champ "images" (1 à 4 fichiers)
//  Retourne : { ok: true, donnees: { medias: [{ url, largeur, hauteur }] } }
//
//  ⚙️ Comment ça marche :
//  1. On vérifie que l'utilisateur est connecté
//  2. On lit les fichiers depuis le formData
//  3. Pour chaque fichier :
//     - On vérifie le format (jpg, png, webp, gif) et la taille (max 5 MB)
//     - On génère un nom unique (timestamp + random) pour éviter les collisions
//     - On sauvegarde le fichier dans public/uploads/posts/
//     - On récupère les dimensions avec sharp
//  4. On retourne les URLs publiques des images
//
//  💡 Pourquoi stocker dans un dossier et pas en base64 en BDD ?
//     - Base64 alourdit la BDD (chaque image = plusieurs KB de texte)
//     - Les fichiers sont servis directement par le serveur web (plus rapide)
//     - Le navigateur peut les mettre en cache
//     - Plus facile à migrer vers Cloudinary plus tard
// ============================================================================

import { NextResponse } from "next/server";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi } from "@/types";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import sharp from "sharp";

// --- Constantes de validation ---
const MAX_TAILLE = 5 * 1024 * 1024; // 5 MB par image
const MAX_IMAGES = 4; // maximum 4 images par post
const EXTENSIONS_AUTORISEES = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

// Type de sortie : un média uploadé avec son URL et ses dimensions
interface MediaUploaded {
  url: string;
  largeur: number | null;
  hauteur: number | null;
}

export async function POST(requete: Request) {
  try {
    // 1. Authentification : il faut être connecté pour uploader
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Tu dois être connecté" },
        { status: 401 }
      );
    }

    // 2. Lecture du formData (multipart/form-data)
    //    Le champ "images" peut contenir plusieurs fichiers (d'où getAll)
    const formData = await requete.formData();
    const fichiers = formData.getAll("images") as File[];

    if (fichiers.length === 0) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Aucune image envoyée" },
        { status: 400 }
      );
    }
    if (fichiers.length > MAX_IMAGES) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: `Maximum ${MAX_IMAGES} images par upload` },
        { status: 400 }
      );
    }

    // 3. Créer le dossier public/uploads/posts/ s'il n'existe pas
    //    process.cwd() = racine du projet Next.js
    const dossierUploads = path.join(process.cwd(), "public", "uploads", "posts");
    // recursive: true → crée aussi les dossiers parents si besoin
    await mkdir(dossierUploads, { recursive: true });

    const medias: MediaUploaded[] = [];

    // 4. Traiter chaque fichier
    for (const fichier of fichiers) {
      // --- Validation du format ---
      const nom = fichier.name.toLowerCase();
      const ext = path.extname(nom); // ex: ".jpg"
      if (!EXTENSIONS_AUTORISEES.includes(ext)) {
        return NextResponse.json<ReponseApi>(
          { ok: false, message: `Format ${ext} non autorisé. Utilise JPG, PNG, WEBP ou GIF.` },
          { status: 400 }
        );
      }

      // --- Validation de la taille ---
      if (fichier.size > MAX_TAILLE) {
        return NextResponse.json<ReponseApi>(
          { ok: false, message: "Image trop grande (max 5 MB)" },
          { status: 400 }
        );
      }

      // --- Génération d'un nom de fichier unique ---
      // Format : timestamp-random.ext  (ex: 1690000000-a7b3c9x2.jpg)
      // On utilise Date.now() + un string aléatoire pour éviter les collisions
      const nomUnique = `${Date.now()}-${Math.random().toString(36).substring(2, 10)}${ext}`;
      const cheminComplet = path.join(dossierUploads, nomUnique);

      // --- Lecture du fichier en buffer ---
      // File.arrayBuffer() lit les données binaires du fichier
      const bytes = await fichier.arrayBuffer();
      const buffer = Buffer.from(bytes); // Buffer = format binaire de Node.js

      // --- Sauvegarde du fichier sur le disque ---
      await writeFile(cheminComplet, buffer);

      // --- URL publique (relative) ---
      // Comme le fichier est dans public/, il sera servi à l'URL /uploads/posts/nomUnique
      const url = `/uploads/posts/${nomUnique}`;

      // --- Récupération des dimensions avec sharp ---
      // sharp est une bibliothèque de traitement d'images
      let largeur: number | null = null;
      let hauteur: number | null = null;
      try {
        const metadata = await sharp(buffer).metadata();
        largeur = metadata.width ?? null;
        hauteur = metadata.height ?? null;
      } catch {
        // Si sharp échoue (format non reconnu), on continue sans dimensions
      }

      medias.push({ url, largeur, hauteur });
    }

    // 5. Retourner la liste des médias uploadés
    return NextResponse.json<ReponseApi<{ medias: MediaUploaded[] }>>(
      { ok: true, message: "Images uploadées", donnees: { medias } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur upload images:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur lors de l'upload" },
      { status: 500 }
    );
  }
}
