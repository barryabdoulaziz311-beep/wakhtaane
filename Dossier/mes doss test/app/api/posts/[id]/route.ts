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
import { obtenirUtilisateurCourant } from "@/lib/auth";

export async function GET(
  _requete: Request,
  {params}: {params: Promise<{id: string}>}
) {
  try {
    //1. Récupérer l'ID depuis l'URL
    const { id } = await params;

    //2. Charger le post avec son auteur et ses médias
    const post = await db.post.findUnique({
      where: { id },
      include: {
        auteur: {
          select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true },
        },
        medias: {orderBy: {ordre: "asc"}},
      },
    });

    if (!post) {
      return NextResponse.json<ReponseApi>(
        {ok: false, message: "Post introuvable"},
        {status: 404}
      );
    }

    //3. Sérialisation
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
        id: m.id,
        url: m.url,
        ordre: m.ordre,
        largeur: m.largeur,
        hauteur: m.hauteur,
      })),
    };

    return NextResponse.json<ReponseApi<{post: PostAvecAuteur}>>(
      { ok: true, donnees: { post: postSerialise }},
      { status: 200 } // 200 = succès (500 était une erreur de copier-coller)
    );

  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/posts/[id] : ", erreur);
    return NextResponse.json<ReponseApi>(
      {ok: false, message: "Erreur serveur"}, {status: 500}
    );
  }
}


export async function DELETE(
  _requete: Request,
  { params }: { params: Promise<{id: string}> }
) {

  const { id } = await params;
  const utilisateur = await obtenirUtilisateurCourant();
  try {
    if (!utilisateur) {
        return NextResponse.json({ ok: false, message: "Non authentifié"}, {status: 401});
    }

    const post = await db.post.findUnique ( {where: {id} } )
    if (!post) {
      return NextResponse.json({ok: false, message: "Publication introuvable"}, {status: 404});
    }

    // ⚠️ Sécurité : on ne peut supprimer QUE ses propres posts.
    // (Si l'auteur du post N'EST PAS l'utilisateur connecté → refus 403.)
    if (post.auteurId !== utilisateur.id) {
      return NextResponse.json({ok: false, message: "Non autorisé"}, {status: 403});
    }

    // Supprimer le post
    await db.post.delete({where: {id} }); // Supprime le post de la base de données. await = on attend que la suppression soit terminée avant de continuer.
    // 200 (et non 204) : 204 = « No Content » → le navigateur ne peut pas lire
    // le corps JSON de la réponse, or le client veut lire {ok, message}.
    return NextResponse.json({ok: true, message: "Publication supprimée"}, {status: 200}); // succès

  } catch (erreur) {
    console.error("[Wakhtâane] Erreur DELETE /api/posts/[id] : ", erreur);
    return NextResponse.json({ok: false, message: "Erreur serveur"}, {status: 500});
  }

}