// ============================================================================
//  API ROUTE : /api/posts
// ----------------------------------------------------------------------------
//  GET  : liste paginée des posts (feed), triés par date décroissante.
//  POST : crée un nouveau post (texte uniquement pour le MVP — images plus tard)
//
//  ⚙️  Le POST nécessite un utilisateur connecté (cookie JWT).
//      Le GET est public (n'importe qui peut lire le feed).
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi, PostAvecAuteur, UtilisateurPublic } from "@/types";

// ----------------------------------------------------------------------------
//  GET /api/posts?page=1&limite=10
// ----------------------------------------------------------------------------
export async function GET(requete: Request) {
  try {
    // Lecture des paramètres de pagination
    const url = new URL(requete.url);
    const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
    const limite = Math.min(50, Math.max(1, Number(url.searchParams.get("limite") ?? "10")));
    const aSkipper = (page - 1) * limite;

    // Récupération des posts avec leur auteur et leurs médias
    const posts = await db.post.findMany({
      orderBy: { createdAt: "desc" }, // du plus récent au plus ancien
      skip: aSkipper,
      take: limite,
      include: {
        auteur: {
          // On sélectionne uniquement les champs publics de l'auteur
          select: {
            id: true,
            pseudo: true,
            prenoms: true,
            nom: true,
            couleur: true,
            initiales: true,
            imageProfil: true,
          },
        },
        medias: {
          orderBy: { ordre: "asc" }, // les médias dans l'ordre 0, 1, 2, 3
        },
      },
    });

    // Sérialisation : on convertit les Dates en ISO strings pour JSON
    const postsSerialises: PostAvecAuteur[] = posts.map((p) => ({
      id: p.id,
      contenu: p.contenu,
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
      auteur: {
        id: p.auteur.id,
        email: "", // email non exposé dans le feed
        pseudo: p.auteur.pseudo,
        prenoms: p.auteur.prenoms,
        nom: p.auteur.nom,
        imageProfil: p.auteur.imageProfil,
        couleur: p.auteur.couleur,
        initiales: p.auteur.initiales,
        bio: null,
        createdAt: p.createdAt.toISOString(),
      },
      medias: p.medias.map((m) => ({
        id: m.id,
        url: m.url,
        ordre: m.ordre,
        largeur: m.largeur,
        hauteur: m.hauteur,
      })),
    }));

    // Compte total pour la pagination côté client
    const total = await db.post.count();

    return NextResponse.json<ReponseApi<{ posts: PostAvecAuteur[]; total: number }>>(
      {
        ok: true,
        donnees: { posts: postsSerialises, total },
      },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/posts:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur lors de la récupération des posts" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------------
//  POST /api/posts
//  Corps : { contenu: string }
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

    // 2. Lecture et validation du corps
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Corps de requête invalide" },
        { status: 400 }
      );
    }

    const { contenu } = corps as { contenu?: string };

    // Validation : contenu requis, non vide, max 500 caractères
    if (!contenu || contenu.trim().length === 0) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { contenu: "Le contenu ne peut pas être vide" } },
        { status: 400 }
      );
    }
    if (contenu.length > 500) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { contenu: "Le contenu ne peut pas dépasser 500 caractères" } },
        { status: 400 }
      );
    }

    // 3. Création du post en BDD
    const nouveauPost = await db.post.create({
      data: {
        contenu: contenu.trim(),
        auteurId: utilisateur.id,
      },
      include: {
        auteur: {
          select: {
            id: true,
            pseudo: true,
            prenoms: true,
            nom: true,
            couleur: true,
            initiales: true,
            imageProfil: true,
          },
        },
        medias: true,
      },
    });

    // 4. Sérialisation et réponse
    const utilisateurPublic: UtilisateurPublic = {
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
    };

    const postSerialise: PostAvecAuteur = {
      id: nouveauPost.id,
      contenu: nouveauPost.contenu,
      createdAt: nouveauPost.createdAt.toISOString(),
      updatedAt: nouveauPost.updatedAt.toISOString(),
      auteur: utilisateurPublic,
      medias: nouveauPost.medias.map((m) => ({
        id: m.id,
        url: m.url,
        ordre: m.ordre,
        largeur: m.largeur,
        hauteur: m.hauteur,
      })),
    };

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
