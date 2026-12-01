// ============================================================================
//  API : /api/posts/[id] — GET détail d'un post
// ----------------------------------------------------------------------------
//  Renvoie : UN post avec son auteur, ses médias, et (plus tard) ses commentaires.
//
//  ⚠️ TODO étape commentaires :
//   Quand on aura le modèle Commentaire, on fera :
//     include: { commentaires: { include: { auteur: true }, orderBy: { createdAt: "asc" } } }
//   Pour l'instant, on renvoie un tableau vide de commentaires.
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { ReponseApi, PostAvecAuteur } from "@/types";

export async function GET(
  _requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Récupérer l'ID depuis l'URL
    const { id } = await params;

    // 2. Charger le post avec son auteur et ses médias
    const post = await db.post.findUnique({
      where: { id },
      include: {
        auteur: {
          select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true },
        },
        medias: { orderBy: { ordre: "asc" } },
      },
    });

    if (!post) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Post introuvable" },
        { status: 404 }
      );
    }

    // 3. Sérialisation
    const postSerialise: PostAvecAuteur = {
      id: post.id,
      contenu: post.contenu,
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
      auteur: {
        id: post.auteur.id, email: "", pseudo: post.auteur.pseudo, prenoms: post.auteur.prenoms,
        nom: post.auteur.nom, imageProfil: post.auteur.imageProfil, couleur: post.auteur.couleur,
        initiales: post.auteur.initiales, bio: null, createdAt: post.createdAt.toISOString(),
      },
      medias: post.medias.map((m) => ({
        id: m.id, url: m.url, ordre: m.ordre, largeur: m.largeur, hauteur: m.hauteur,
      })),
    };

    return NextResponse.json<ReponseApi<{ post: PostAvecAuteur }>>(
      { ok: true, donnees: { post: postSerialise } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/posts/[id]:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
