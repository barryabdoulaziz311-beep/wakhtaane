// ============================================================================
//  API : /api/posts/[id] — GET détail d'un post, DELETE suppression
// ----------------------------------------------------------------------------
//  GET    : renvoie UN post avec son auteur, ses médias, ses COMPTEURS
//           d'interactions et les drapeaux aimeParMoi / repartageParMoi.
//  DELETE : supprime SON propre post (l'auteur uniquement).
//
//  🛠 BUGS CORRIGÉS dans cette version (à comprendre, c'est formateur) :
//   1) GET renvoyait { status: 500 } alors que tout avait réussi. Le status
//      se lit AVANT la réponse : 500 = « erreur serveur ». Un succès = 200.
//      (Personne ne l'avait vu car le navigateur n'affiche pas le status
//      quand le JSON est bon... mais fetch() côté client, lui, le voit !)
//   2) DELETE testait `if (post.auteurId === utilisateur.id) → 403`, c'est
//      l'INVERSE : ça refusait l'AUTEUR et autorisait... tout le monde !
//      Condition correcte : refuser quand l'id DIFFÈRE ( !== ).
//   3) DELETE répondait 204 AVEC un corps JSON. 204 = « No Content » : pas
//      de corps autorisé. Et le client faisait response.json() → plantage
//      silencieux. On renvoie donc 200 + { ok: true }.
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { ReponseApi, PostAvecAuteur } from "@/types";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { INCLUDES_POST, serialiserPost } from "@/lib/serialisation-post";



export async function GET(
  _requete: Request,
  {params}: {params: Promise<{id: string}>}
) {
  try {
    //1. Récupérer l'ID depuis l'URL
    const { id } = await params;

    /*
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
    */
   // ⚡(v interract 2.2)
   //2. Charger le post avec l'include standard partagé (auteur + médias +
    //   compteurs + post cité — voir src/lib/serialisation-post.ts)
    const post = await db.post.findUnique({
      where: { id },
      include: INCLUDES_POST,
    });

    if (!post) {
      return NextResponse.json<ReponseApi>(
        {ok: false, message: "Post introuvable"},
        {status: 404}
      );
    }

    /*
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
  */
  
    //2bis. Drapeaux « aimé / repartagé par moi » (si connecté)
    const utilisateur = await obtenirUtilisateurCourant();
    const [monLike, monRepost] = utilisateur
      ? await Promise.all([
          db.like.findUnique({
            where: { postId_utilisateurId: { postId: id, utilisateurId: utilisateur.id } },
            select: { postId: true },
          }),
          db.repost.findUnique({
            where: { postId_utilisateurId: { postId: id, utilisateurId: utilisateur.id } },
            select: { postId: true },
          }),
        ])
      : [null, null];

    //3. Sérialisation via le sérialiseur partagé (compteurs + drapeaux
    //   + citation — même format que partout ailleurs)
    const postSerialise: PostAvecAuteur = serialiserPost(post, {
      aimeParMoi: Boolean(monLike),
      repartageParMoi: Boolean(monRepost),
    });

    // 🛠 BUG CORRIGÉ : succès → status 200 (avant : 500 !)
    return NextResponse.json<ReponseApi<{post: PostAvecAuteur}>>(
      { ok: true, donnees: { post: postSerialise }},
      { status: 200 }
    );

  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/posts/[id] : ", erreur);
    return NextResponse.json<ReponseApi>(
      {ok: false, message: "Erreur serveur"}, {status: 500}
    );
  }
}

/*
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
*/


// ⚡(v interract 2.2)
// ----------------------------------------------------------------------------
//  DELETE — supprimer un post (uniquement par son auteur)
// ----------------------------------------------------------------------------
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

    // 🛠 BUG CORRIGÉ : on refuse si l'utilisateur N'EST PAS l'auteur.
    // Avant : `post.auteurId === utilisateur.id` refusait... l'auteur lui-même
    // et laissait passer n'importe qui d'autre. Toujours tester le cas qui
    // doit ÉCHOUER dans un garde-fou : ici « pas l'auteur » → 403.
    if (post.auteurId !== utilisateur.id) {
      return NextResponse.json({ok: false, message: "Non autorisé"}, {status: 403});
    }

    // Supprimer le post
    // (Cascade : Prisma supprime aussi medias, likes, commentaires, reposts)
    await db.post.delete({where: {id} });

    // 🛠 BUG CORRIGÉ : 200 + corps JSON explicite (avant : 204 + corps —
    // un 204 ne doit PAS avoir de corps, et le client faisait response.json())
    return NextResponse.json({ok: true, message: "Publication supprimée"}, {status: 200});

  } catch (erreur) {
    console.error("[Wakhtâane] Erreur DELETE /api/posts/[id] : ", erreur);
    return NextResponse.json({ok: false, message: "Erreur serveur"}, {status: 500});
  }

}
