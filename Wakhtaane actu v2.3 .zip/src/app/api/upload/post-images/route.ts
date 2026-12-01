// ============================================================================
//  API ROUTE : /api/upload/post-images
// ----------------------------------------------------------------------------
//  POST : upload d'images AVANT la publication d'un post.
//
//  ⚡(v2.3) — fichier AJOUTÉ. Il manquait : le ComposeurModal appelait déjà
//      cette route (exercice « upload d'images »), mais elle n'existait pas
//      dans le projet → le bouton 📷 échouait silencieusement. La voilà.
//
//  ⚙️  POURQUOI upload AVANT de publier (et pas avec le post) ?
//      1. L'utilisateur peut ajouter/retirer des images SANS rien publier
//         → on ne salit pas la BDD d'images « orphelines » rattachées à rien.
//      2. La publication (POST /api/posts) reçoit ensuite juste des URLs.
//      3. En prod (Netlify), le disque est read-only : ce sera Cloudinary
//         ou similaire — seul CE fichier changera, le reste de l'app
//         continuera d'envoyer `medias: [{ url, ... }]` tel quel.
//
//  Flux complet (côté client) :
//   1. Le composeur ouvre le sélecteur de fichiers (input file caché)
//   2. Il POSTe les fichiers ici en multipart/form-data (champ "images")
//   3. Ici : auth → validation → redimensionnement (sharp) → écriture disque
//   4. On répond { ok, donnees: { medias: [{ url, largeur, hauteur }] } }
//   5. Le composeur affiche les aperçus, puis envoie les URLs à /api/posts
//
//  ⚠️  Auth obligatoire : sans ça, n'importe qui remplirait le disque.
// ============================================================================

import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi } from "@/types";

// ----------------------------------------------------------------------------
//  CONSTANTES — mêmes limites que partout ailleurs dans l'app
// ----------------------------------------------------------------------------
const MAX_IMAGES_PAR_REQUETE = 4; // cohérent avec POST /api/posts et le composeur
const TAILLE_MAX_OCTETS = 8 * 1024 * 1024; // 8 Mo par image (large marge photo smartphone)
const DIMENSION_MAX = 1600; // on rétrécit toute image plus grande que 1600px

// MIME types acceptés (sharp sait tous les lire) + extension de sortie.
// On convertit TOUT en .webp : ~30 % plus léger que le JPEG à qualité
// égale → feed plus rapide, disque moins rempli. (Le webp est supporté
// par tous les navigateurs depuis des années.)
const TYPES_ACCEPTES: Record<string, boolean> = {
  "image/jpeg": true,
  "image/png": true,
  "image/webp": true,
};

// Où écrire les fichiers : public/uploads/posts → servies statiquement
// par Next.js (dossier public = fichiers servis tels quels, aucune route à écrire)
const DOSSIER_DESTINATION = path.join(process.cwd(), "public", "uploads", "posts");

// ----------------------------------------------------------------------------
//  POST /api/upload/post-images
//  Corps : multipart/form-data, champ "images" (1 à 4 fichiers)
//  Réponse : { ok: true, donnees: { medias: [{ url, largeur, hauteur }] } }
// ----------------------------------------------------------------------------
export async function POST(requete: Request) {
  try {
    // --- 1. Authentification (même garde-fou que POST /api/posts) ---
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Tu dois être connecté pour charger des images" },
        { status: 401 }
      );
    }

    // --- 2. Lecture du multipart ---
    // requête du navigateur <form> → FormData côté serveur (symétrique !)
    const formData = await requete.formData();
    const fichiers = formData.getAll("images").filter((f): f is File => f instanceof File);

    if (fichiers.length === 0) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Aucune image reçue (champ « images » manquant ?)" },
        { status: 400 }
      );
    }
    if (fichiers.length > MAX_IMAGES_PAR_REQUETE) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: `Maximum ${MAX_IMAGES_PAR_REQUETE} images par requête` },
        { status: 400 }
      );
    }

    // --- 3. Validation fichier par fichier (type MIME + taille) ---
    for (const fichier of fichiers) {
      if (!TYPES_ACCEPTES[fichier.type]) {
        return NextResponse.json<ReponseApi>(
          {
            ok: false,
            message: `Format non supporté (${fichier.type || "inconnu"}). Formats acceptés : JPEG, PNG, WebP`,
          },
          { status: 400 }
        );
      }
      if (fichier.size > TAILLE_MAX_OCTETS) {
        return NextResponse.json<ReponseApi>(
          { ok: false, message: `« ${fichier.name} » dépasse la limite de 8 Mo` },
          { status: 400 }
        );
      }
    }

    // --- 4. Traitement + écriture disque ---
    // mkdir recursive : crée le dossier (et ses parents) s'il n'existe pas,
    // ne fait rien s'il existe déjà — pas d'erreur à gérer.
    await mkdir(DOSSIER_DESTINATION, { recursive: true });

    const medias: { url: string; largeur: number; hauteur: number }[] = [];

    for (const fichier of fichiers) {
      // Nom de fichier unique : horodatage + 8 caractères aléatoires.
      // (Même convention que les fichiers du seed : 1786237789439-h9kt1o7a.png)
      // Deux personnes uploadant la même photo → deux noms différents,
      // aucune collision possible.
      const suffixe = crypto.randomBytes(4).toString("hex"); // 8 caractères hexadécimaux
      const nomFichier = `${Date.now()}-${suffixe}.webp`;

      // sharp : bibliothèque de traitement d'image (compresser, redimensionner…).
      //   .rotate()            → respecte l'orientation EXIF (la photo prise en
      //                           portrait sur téléphone arrive parfois « couchée »
      //                           à cause de ses métadonnées ; rotate la remet droite)
      //   .resize({ fit: "inside", withoutEnlargement: true })
      //                        → rétrécit dans une boîte de 1600×1600 SANS jamais
      //                           agrandir une petite image ni déformer le ratio
      //   .webp({ quality: 82 }) → conversion WebP, qualité 82 = bon compromis
      const image = sharp(Buffer.from(await fichier.arrayBuffer()))
        .rotate()
        .resize(DIMENSION_MAX, DIMENSION_MAX, {
          fit: "inside", // garde les proportions, tient DANS la boîte
          withoutEnlargement: true, // ne grossit pas une image plus petite
        })
        .webp({ quality: 82 });

      // toBuffer : exécute la chaîne et renvoie l'image finale en mémoire.
      const bufferFinal = await image.toBuffer();
      // metadata : les dimensions FINALES (après resize) → on les stocke dans
      // la table Media → la grille d'affichage connaît le ratio sans télécharger
      // l'image (utile pour réserver la place et éviter le « saut » de mise en page)
      const infos = await sharp(bufferFinal).metadata();
      const largeur = infos.width ?? null;
      const hauteur = infos.height ?? null;

      // Écriture disque. L'URL publique est le chemin RELATIF au dossier
      // public/ : /uploads/posts/xxx.webp (le navigateur sait la résoudre).
      await writeFile(path.join(DOSSIER_DESTINATION, nomFichier), bufferFinal);

      medias.push({ url: `/uploads/posts/${nomFichier}`, largeur, hauteur });
    }

    // --- 5. Réponse au composeur ---
    return NextResponse.json<ReponseApi<{ medias: typeof medias }>>(
      {
        ok: true,
        message: `${medias.length} image(s) chargée(s)`,
        donnees: { medias },
      },
      { status: 201 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/upload/post-images:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur pendant le chargement des images" },
      { status: 500 }
    );
  }
}
