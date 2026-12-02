// ============================================================================
//  API ROUTE : /api/upload/post-images
// ----------------------------------------------------------------------------
//  POST : upload d'images AVANT la publication d'un post.
//
//  ⚙️  POURQUOI upload AVANT de publier (et pas avec le post) ?
//      1. L'utilisateur peut ajouter/retirer des images SANS rien publier
//         → on ne salit pas la BDD d'images « orphelines » rattachées à rien.
//      2. La publication (POST /api/posts) reçoit ensuite juste des URLs.
//      3. Le stockage réel (disque en dev, Cloudinary en prod) est une
//         décision D'INFRASTRUCTURE : elle vit dans src/lib/stockage-images.ts,
//         pas dans l'app. Cette route ne fait que : auth → validation →
//         délégation → réponse. (Voir la note ⚡(v2.5) ci-dessous.)
//
//  ⚡(v2.5) — REFACTORING : tout le traitement (sharp, écriture disque) est
//      parti dans la lib partagée stockage-images.ts, qui écrit sur le
//      disque en dev et vers Cloudinary en production. Comportement en dev :
//      IDENTIQUE à avant. Comportement en prod : les images survivent enfin
//      aux déploiements (le disque Netlify est éphémère).
//      Bonus : la même lib sert /api/upload/photo-profil — un seul pipeline
//      d'image pour toute l'app.
//
//  Flux complet (côté client) :
//   1. Le composeur ouvre le sélecteur de fichiers (input file caché)
//   2. Il POSTe les fichiers ici en multipart/form-data (champ "images")
//   3. Ici : auth → validation → compression (sharp) → stockage
//   4. On répond { ok, donnees: { medias: [{ url, largeur, hauteur }] } }
//   5. Le composeur affiche les aperçus, puis envoie les URLs à /api/posts
//
//  ⚠️  Auth obligatoire : sans ça, n'importe qui remplirait le stockage.
// ============================================================================

import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { sauvegarderImageWebp } from "@/lib/stockage-images";
import type { ReponseApi } from "@/types";
import type { ResultatImage } from "@/types/stockage-images";

// ----------------------------------------------------------------------------
//  CONSTANTES — mêmes limites que partout ailleurs dans l'app
// ----------------------------------------------------------------------------
const MAX_IMAGES_PAR_REQUETE = 4; // cohérent avec POST /api/posts et le composeur
const TAILLE_MAX_OCTETS = 8 * 1024 * 1024; // 8 Mo par image (marge photo smartphone)
const DIMENSION_MAX = 1600; // on rétrécit toute image plus grande (posts)

// MIME types acceptés (sharp sait tous les lire — on refuse tout le reste,
// y compris les GIF qui cachent parfois des payloads animés énormes)
const TYPES_ACCEPTES: Record<string, boolean> = {
  "image/jpeg": true,
  "image/png": true,
  "image/webp": true,
};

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

    // --- 4. Traitement + stockage, fichier par fichier ---
    const medias: ResultatImage[] = [];

    for (const fichier of fichiers) {
      // Identifiant unique du fichier : horodatage + 8 caractères aléatoires.
      // (Même convention que les fichiers du seed : 1786237789439-h9kt1o7a)
      // Deux personnes uploadant la même photo → deux identifiants différents,
      // aucune collision possible.
      const suffixe = crypto.randomBytes(4).toString("hex"); // 8 caractères hexa
      const identifiant = `${Date.now()}-${suffixe}`;

      // ⚡(v2.5) — TOUT le travail image + stockage vit dans la lib partagée
      // (sharp : EXIF + resize 1600 + WebP q82 ; puis disque OU Cloudinary
      // selon la configuration — cette route n'a plus à le savoir)
      const resultat = await sauvegarderImageWebp(
        Buffer.from(await fichier.arrayBuffer()),
        "posts",
        DIMENSION_MAX,
        identifiant
      );

      medias.push(resultat);
    }

    // --- 5. Réponse au composeur ---
    return NextResponse.json<ReponseApi<{ medias: ResultatImage[] }>>(
      {
        ok: true,
        message: `${medias.length} image(s) chargée(s)`,
        donnees: { medias },
      },
      { status: 201 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/upload/post-images:", erreur);
    // ⚡(v2.10) — DIAGNOSTIC EN LIGNE : avant, TOUT échec (Cloudinary mal
    // configuré, cloud name invalide…) était avalé dans un « Erreur pendant
    // le chargement des images » générique — impossible de comprendre quoi
    // que ce soit sans les logs Netlify. Le message RÉEL de l'erreur est
    // désormais renvoyé au client (le toast l'affiche). Aucun secret ne
    // figure jamais dans ces messages : l'API secret n'y apparaît pas,
    // seulement la CAUSE du refus (ex. « cloud name not found »).
    const detail = erreur instanceof Error ? erreur.message : String(erreur);
    return NextResponse.json<ReponseApi>(
      {
        ok: false,
        message: `Erreur pendant le chargement des images — ${detail}`,
      },
      { status: 500 }
    );
  }
}
