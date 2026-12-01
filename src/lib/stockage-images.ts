// ============================================================================
//  LIB : stockage-images — où et comment écrire les images uploadées
// ----------------------------------------------------------------------------
//  ⚡(v2.5) — fichier AJOUTÉ (déploiement Netlify).
//
//  LE PROBLÈME QUE CE FICHIER RÈGLE :
//  En dev, écrire dans public/uploads/... fonctionne : le disque est à nous.
//  En production (Netlify), le système de fichiers est LECTURE SEULE et
//  éphémère : toute image écrite disparaît (au premier déploiement, ou à la
//  recréation de l'instance). Il faut donc un stockage externe — ici
//  Cloudinary (offre gratuite généreuse), mais le principe serait identique
//  avec S3, R2, ou n'importe quel service d'objets.
//
//  LA SOLUTION : UN SEUL POINT DE PASSAGE.
//  Les routes d'upload (post-images, photo-profil) appellent
//  sauvegarderImageWebp() sans savoir où l'image atterrit :
//   - si les variables CLOUDINARY_* sont définies  → upload vers Cloudinary,
//     on renvoie l'URL sécurée de Cloudinary (secure_url) ;
//   - sinon (dev, ou prod sans Cloudinary)         → écriture disque locale
//     dans public/uploads/{dossier}/, URL relative comme avant.
//
//  ⚙️ Configuration (voir .env.example) :
//      CLOUDINARY_CLOUD_NAME   — le « sous-domaine » de ton compte
//      CLOUDINARY_API_KEY      — la clé publique
//      CLOUDINARY_API_SECRET   — le secret (JAMAIS côté client !)
//
//  L'UPLOAD SIGNÉ SANS SDK, COMMENT ÇA MARCHE :
//  Cloudinary accepte les uploads POST multipart avec une signature :
//      signature = SHA1(« dossier=...&timestamp=... » + api_secret)
//  (les paramètres signés sont triés par ordre alphabétique — c'est la règle
//   de Cloudinary). On construit ça avec le module node:crypto standard :
//   zéro dépendance à installer, rien à mettre à jour.
// ============================================================================

import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";
import type { ResultatImage } from "@/types/stockage-images";

// ----------------------------------------------------------------------------
//  Cloudinary est-il configuré ? (les 3 variables doivent être présentes)
// ----------------------------------------------------------------------------
export function cloudinaryConfigure(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );
}

// ----------------------------------------------------------------------------
//  L'upload signé vers l'API REST de Cloudinary
// ----------------------------------------------------------------------------
async function uploaderVersCloudinary(
  buffer: Buffer,
  dossier: string,
  identifiant: string
): Promise<{ secureUrl: string; largeur: number | null; hauteur: number | null }> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME!;
  const cleApi = process.env.CLOUDINARY_API_KEY!;
  const secretApi = process.env.CLOUDINARY_API_SECRET!;

  // 1. La signature : paramètres triés alphabétiquement, joints par « & »,
  //    avec le secret APPENDU à la fin. C'est la règle de signature de
  //    Cloudinary (voir leur doc « Signed uploads »).
  const horodatage = Math.round(Date.now() / 1000);
  const dossierDistant = `wakhtaane/${dossier}`;
  const parametres: Record<string, string> = {
    folder: dossierDistant,
    timestamp: String(horodatage),
  };
  const aSigner = Object.keys(parametres)
    .sort() // ordre alphabétique imposé par Cloudinary
    .map((cle) => `${cle}=${parametres[cle]}`)
    .join("&") + secretApi;

  const signature = crypto.createHash("sha1").update(aSigner).digest("hex");

  // 2. Le multipart/form-data : FormData et Blob existent aussi côté Node 18+
  //    (même API que dans le navigateur — pratique pour du code partagé).
  const formulaire = new FormData();
  formulaire.append("file", new Blob([new Uint8Array(buffer)]), `${identifiant}.webp`);
  formulaire.append("api_key", cleApi);
  formulaire.append("timestamp", String(horodatage));
  formulaire.append("folder", dossierDistant);
  formulaire.append("signature", signature);

  // 3. L'appel REST et la lecture de la réponse
  const reponse = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formulaire }
  );
  const donnees = await reponse.json();

  if (!reponse.ok) {
    throw new Error(
      `Cloudinary a refusé l'upload : ${donnees?.error?.message ?? reponse.status}`
    );
  }

  return {
    secureUrl: donnees.secure_url as string,
    largeur: donnees.width ?? null,
    hauteur: donnees.height ?? null,
  };
}

// ----------------------------------------------------------------------------
//  sauvegarderImageWebp — LA fonction qu'appellent les routes d'upload
// ----------------------------------------------------------------------------
//  Elle fait TOUT le traitement IMAGE (le même pipeline que l'ancienne route
//  post-images, à une nuance près : la dimension max dépend du dossier) :
//    .rotate()                → respecte l'orientation EXIF (photos téléphone)
//    .resize(fit: inside)     → rétrécit sans déformer ni agrandir
//    .webp({ quality: 82 })   → ~30 % plus léger que le JPEG à qualité égale
//  Puis elle écrit où il faut (Cloudinary si configuré, disque sinon) et
//  renvoie { url, largeur, hauteur } — un format unique pour toute l'app.
//
//  @param buffer         les octets bruts du fichier reçu
//  @param dossier        "posts" ou "avatars" (sous-dossier local ET distant)
//  @param dimensionMax   1600 pour les posts, 500 pour les avatars
//  @param identifiant    préfixe du nom de fichier (ex: "1786237914596-a1b2")
export async function sauvegarderImageWebp(
  buffer: Buffer,
  dossier: "posts" | "avatars",
  dimensionMax: number,
  identifiant: string
): Promise<ResultatImage> {
  // --- 1. Le pipeline sharp (identique dev / prod : on uploade la version
  //     optimisée, jamais le fichier brut de plusieurs Mo) ---
  const image = sharp(buffer)
    .rotate()
    .resize(dimensionMax, dimensionMax, {
      fit: "inside",           // garde les proportions, tient DANS la boîte
      withoutEnlargement: true, // ne grossit pas une image plus petite
    })
    .webp({ quality: 82 });

  const bufferFinal = await image.toBuffer();

  // Les dimensions FINALES (après resize) → stockées dans la table Media pour
  // que la grille d'affichage réserve la bonne place (anti « saut » de layout)
  const infos = await sharp(bufferFinal).metadata();

  // --- 2a. Production (ou tout env configuré) : Cloudinary ---
  if (cloudinaryConfigure()) {
    const resultat = await uploaderVersCloudinary(bufferFinal, dossier, identifiant);
    return {
      url: resultat.secureUrl,
      largeur: resultat.largeur ?? infos.width ?? null,
      hauteur: resultat.hauteur ?? infos.height ?? null,
    };
  }

  // --- 2b. Développement : écriture disque dans public/uploads/{dossier}/ ---
  const nomFichier = `${identifiant}.webp`;
  const dossierDestination = path.join(process.cwd(), "public", "uploads", dossier);

  // mkdir recursive : crée le dossier (et ses parents) s'il n'existe pas,
  // ne fait rien sinon — pas d'erreur à gérer
  await mkdir(dossierDestination, { recursive: true });
  await writeFile(path.join(dossierDestination, nomFichier), bufferFinal);

  return {
    url: `/uploads/${dossier}/${nomFichier}`, // chemin RELATIF à public/
    largeur: infos.width ?? null,
    hauteur: infos.height ?? null,
  };
}

// ----------------------------------------------------------------------------
//  supprimerImageLocale — le ménage quand on remplace/supprime une image
// ----------------------------------------------------------------------------
//  En dev seulement : retire le fichier disque d'une URL locale
//  (/uploads/...). Les URLs Cloudinary sont ignorées (Cloudinary garde ses
//  fichiers ; c'est acceptable pour une beta — l'offre est facturée au
//  stockage réel, quelques Ko de WebP ne pèseront jamais lourd).
export async function supprimerImageLocale(url: string | null | undefined): Promise<void> {
  if (!url || !url.startsWith("/uploads/")) return; // rien à faire (ou distant)

  const chemin = path.join(process.cwd(), "public", url);
  try {
    await unlink(chemin);
  } catch {
    // le fichier n'existe pas (déjà supprimé, base migrée...) : on ignore —
    // un ménage manqué ne doit jamais faire échouer une requête
  }
}
