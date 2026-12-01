// ============================================================================
//  API ROUTE : /api/posts
// ----------------------------------------------------------------------------
//  GET  : une page du FIL FUSIONNÉ (posts + reposts sans texte).
//  POST : crée un nouveau post (texte + images, avec ou sans citation).
//
//  ⚙️  Le POST nécessite un utilisateur connecté (cookie JWT).
//      Le GET est public (n'importe qui peut lire le feed).
//
//  ⚡(v2.4) — LE FIL FUSIONNÉ :
//      Avant, le GET ne renvoyait que des posts : les reposts SANS texte
//      (les lignes de la table Repost) n'apparaissaient NULLE PART, et
//      suivre quelqu'un ne changeait rien au fil. Désormais :
//        GET /api/posts?filtre=tout         → tout le monde (défaut)
//        GET /api/posts?filtre=abonnements  → les gens que je suis (+ moi)
//      La réponse contient `elements` (voir le type ElementFil dans
//      src/types) : chaque élément est soit un post, soit un repost
//      (« X a repartagé ») — le composant Feed affiche les deux.
//
//      Toute la logique de fusion vit dans src/lib/elements-fil.ts
//      (chargée AUSSI par la page / côté serveur : zéro duplication).
//
//  🛠 BUG CORRIGÉ (v2.4) : la ligne de déstructuration des likes/reposts
//      avait perdu son crochet ouvrant (`const esLikes, mesReposts] =`)
//      → erreur de syntaxe, l'app ne compilait plus. La logique ayant
//      déménagé dans elements-fil.ts, le bug disparaît avec l'ancien code.
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { INCLUDES_POST, serialiserPost } from "@/lib/serialisation-post";
import { chargerElementsFil } from "@/lib/elements-fil";
import type { ReponseApi, PostAvecAuteur, ElementFil } from "@/types";

// ----------------------------------------------------------------------------
//  GET /api/posts?page=1&limite=20&filtre=tout|abonnements
// ----------------------------------------------------------------------------
export async function GET(requete: Request) {
  try {
    // --- Lecture des paramètres d'URL ---
    // new URL() découpe l'URL ; searchParams.get() renvoie la valeur
    // d'un paramètre (?page=2&limite=20&filtre=abonnements) ou null.
    const url = new URL(requete.url);
    const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
    // limite : 20 par défaut, bornée entre 1 et 50 (sécurité)
    const limite = Math.min(50, Math.max(1, Number(url.searchParams.get("limite") ?? "20")));
    // filtre : "tout" (défaut) ou "abonnements" (timeline des gens suivis)
    const brut = url.searchParams.get("filtre");
    const filtre = brut === "abonnements" ? "abonnements" : "tout";

    // L'utilisateur connecté (pour le filtre + les drapeaux aimeParMoi…)
    const utilisateur = await obtenirUtilisateurCourant();

    // --- Le fil fusionné (logique partagée dans src/lib/elements-fil.ts) ---
    const { elements, total } = await chargerElementsFil({
      utilisateur,
      page,
      limite,
      filtre,
    });

    return NextResponse.json<ReponseApi<{ elements: ElementFil[]; total: number }>>(
      { ok: true, donnees: { elements, total } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/posts:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur lors de la récupération du fil" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------------
//  POST /api/posts
//  Corps : { contenu: string, medias?: [...], citePostId?: string }
//
//  citePostId = le repost AVEC TEXTE (citation / quote-tweet) : on crée un
//  NOUVEAU post normal, dont citePostId pointe vers le post d'origine.
//  (Le repost SANS texte, lui, est une simple ligne Repost — route
//  /api/posts/[id]/repartager.)
// ----------------------------------------------------------------------------
export async function POST(requete: Request) {
  try {
    // 1. Authentification : qui est connecté ?
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Tu dois être connecté pour publier" },
        { status: 401 }
      );
    }

    // 2. Lecture et validation du corps de la requête
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Corps de requête invalide" },
        { status: 400 }
      );
    }

    const { contenu, medias: mediasInput, citePostId } = corps as {
       contenu?: string;
       medias?: { url: string; ordre: number; largeur?: number | null; hauteur?: number | null; }[];
       citePostId?: string | null;
    };

    // Validation : un post doit avoir soit du texte, soit au moins une image
    const aContenu = contenu && contenu.trim().length > 0;
    const aMedias = mediasInput && mediasInput.length > 0;
    if (!aContenu && !aMedias) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { contenu: "Ajoute du texte ou une image" } },
        { status: 400 }
      );
    }
    if (contenu && contenu.length > 500) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { contenu: "Le contenu ne doit pas dépasser 500 caractères" } },
        { status: 400 }
      );
    }
    if (mediasInput && mediasInput.length > 4) { // pas plus de 4 images
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { medias: "Maximum 4 images par post" } },
        { status: 400 }
      );
    }

    // 3. Citation : le post cité existe-t-il ?
    //    (null/undefined → simple post sans citation, on ne touche à rien)
    let postCite: { id: string } | null = null;
    if (citePostId) {
      postCite = await db.post.findUnique({
        where: { id: citePostId },
        select: { id: true },
      });
      if (!postCite) {
        return NextResponse.json<ReponseApi>(
          { ok: false, erreurs: { citePostId: "La publication citée est introuvable" } },
          { status: 404 }
        );
      }
    }

    // 4. Création du post AVEC les médias en une seule requête Prisma
    //    (Prisma crée les enregistrements liés en même temps que le parent
    //    grâce à "create" dans la relation "medias")
    const nouveauPost = await db.post.create({
      data: {
        contenu: contenu?.trim() ?? "",
        auteurId: utilisateur.id,
        // Citation éventuelle : si le post d'origine est un jour supprimé,
        // la BDD passera citePostId à null (onDelete: SetNull — voir le schéma)
        citePostId: postCite?.id ?? null,
        medias: mediasInput && mediasInput.length > 0
          ? {
            create: mediasInput.map((m) => ({
              url: m.url,
              ordre: m.ordre,
              largeur: m.largeur ?? null,
              hauteur: m.hauteur ?? null,
            })),
          }
          : undefined,
      },
      include: INCLUDES_POST,
    });

    // 5. Sérialisation (sérialiseur partagé — gère la citation incluse)
    //    et réponse 201 (« Created »)
    const postSerialise: PostAvecAuteur = serialiserPost(nouveauPost);

    return NextResponse.json<ReponseApi<{ post: PostAvecAuteur }>>(
      { ok: true, message: "Post publié", donnees: { post: postSerialise } },
      { status: 201 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/posts:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur lors de la création du post" },
      { status: 500 }
    );
  }
}
