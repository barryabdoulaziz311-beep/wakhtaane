// ============================================================================
//  API : /api/posts/[id] — GET détail, PATCH modification, DELETE suppression
// ----------------------------------------------------------------------------
//  GET    : renvoie UN post avec son auteur, ses médias, ses COMPTEURS
//           d'interactions et les drapeaux aimeParMoi / repartageParMoi.
//  DELETE : supprime SON propre post (l'auteur uniquement).
//  PATCH  : ⚡(v2.4) modifie SON propre post (texte + remplacement des images).
//
//  🛠 BUGS CORRIGÉS dans les versions précédentes (à comprendre, c'est formateur) :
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
// ⚡(v2.4) — PATCH : le dernier morceau manquant du CRUD.
//      La modification réutilise EXACTEMENT les mêmes règles de validation
//      que la création (POST /api/posts) : max 500 caractères, max 4 images,
//      « du texte OU au moins une image ». Côté client, le corps envoyé est
//      { contenu, medias } où medias est la liste COMPLETE souhaitée
//      (existantes conservées + nouvelles ajoutées) : le serveur remplace
//      toutes les lignes Media du post par cette liste — simple et prévisible.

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
  
    //2bis. Drapeaux « aimé / détesté / repartagé par moi » (si connecté)
    //      ⚡(v2.13) — monDesaime en 2e position (table Desaime, même pattern)
    const utilisateur = await obtenirUtilisateurCourant();
    const [monLike, monDesaime, monRepost] = utilisateur
      ? await Promise.all([
          db.like.findUnique({
            where: { postId_utilisateurId: { postId: id, utilisateurId: utilisateur.id } },
            select: { postId: true },
          }),
          db.desaime.findUnique({
            where: { postId_utilisateurId: { postId: id, utilisateurId: utilisateur.id } },
            select: { postId: true },
          }),
          db.repost.findUnique({
            where: { postId_utilisateurId: { postId: id, utilisateurId: utilisateur.id } },
            select: { postId: true },
          }),
        ])
      : [null, null, null];

    //3. Sérialisation via le sérialiseur partagé (compteurs + drapeaux
    //   + citation — même format que partout ailleurs)
    const postSerialise: PostAvecAuteur = serialiserPost(post, {
      aimeParMoi: Boolean(monLike),
      desaimeParMoi: Boolean(monDesaime), // ⚡(v2.13)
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

// ----------------------------------------------------------------------------
//  PATCH — modifier un post (uniquement par son auteur) ⚡(v2.4)
// ----------------------------------------------------------------------------
//  Corps accepté : { contenu?: string, medias?: {url, ordre, largeur?, hauteur?}[] }
//   - contenu absent    → le texte actuel est conservé
//   - medias absent     → les images actuelles sont conservées
//   - medias: []        → TOUTES les images sont retirées (le texte devient
//                         alors obligatoire — un post ne peut pas être vide)
//   - medias: [...]     → la liste REMPLACE les images actuelles (le client
//                         envoie les conservées + les nouvelles, avec leur ordre)
// ----------------------------------------------------------------------------
export async function PATCH(
  requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // 1. Authentification : modifier exige d'être connecté
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json({ ok: false, message: "Non authentifié" }, { status: 401 });
    }

    // 2. Le post existe ?
    const post = await db.post.findUnique({ where: { id }, select: { id: true, auteurId: true } });
    if (!post) {
      return NextResponse.json({ ok: false, message: "Publication introuvable" }, { status: 404 });
    }

    // 3. Garde-fou : seul l'AUTEUR peut modifier (même règle que DELETE)
    if (post.auteurId !== utilisateur.id) {
      return NextResponse.json({ ok: false, message: "Non autorisé" }, { status: 403 });
    }

    // 4. Lecture du corps
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json({ ok: false, message: "Corps de requête invalide" }, { status: 400 });
    }

    const { contenu, medias: mediasInput } = corps as {
      contenu?: string;
      medias?: { url: string; ordre: number; largeur?: number | null; hauteur?: number | null }[];
    };

    // 5. Validation — mêmes règles que POST /api/posts :
    //    max 500 caractères, max 4 images, « du texte OU une image ».
    //    Le « OU » se vérifie sur l'ÉTAT FINAL du post (après modification) :
    //    si le client retire toutes les images, il doit rester du texte.
    if (contenu !== undefined && contenu !== null && contenu.length > 500) {
      return NextResponse.json(
        { ok: false, erreurs: { contenu: "Le contenu ne doit pas dépasser 500 caractères" } },
        { status: 400 }
      );
    }
    if (mediasInput && mediasInput.length > 4) {
      return NextResponse.json(
        { ok: false, erreurs: { medias: "Maximum 4 images par post" } },
        { status: 400 }
      );
    }

    // L'état FINAL du post (après modification) doit respecter la règle
    // « du texte OU au moins une image ». On le reconstitue :
    //   - texte final   = le contenu envoyé, sinon le contenu actuel
    //   - images finales = la liste envoyée, sinon les images actuelles
    const postActuel = await db.post.findUnique({
      where: { id },
      select: { contenu: true },
    });
    const texteFinal = (
      contenu !== undefined && contenu !== null ? contenu : postActuel?.contenu ?? ""
    ).trim();

    let nbMediasFinaux: number;
    if (mediasInput !== undefined) {
      nbMediasFinaux = mediasInput.length; // liste fournie → c'est elle qui compte
    } else {
      nbMediasFinaux = await db.media.count({ where: { postId: id } });
    }

    if (texteFinal.length === 0 && nbMediasFinaux === 0) {
      return NextResponse.json(
        { ok: false, erreurs: { contenu: "Ajoute du texte ou une image" } },
        { status: 400 }
      );
    }

    // 6. Mise à jour dans une TRANSACTION : soit TOUT réussit (texte +
    //    remplacement des images), soit RIEN ne change. Sans transaction,
    //    une panne au milieu laisserait le post dans un état mixte.
    const postModifie = await db.$transaction(async (tx) => {
      // a. Remplacement des images si une liste a été fournie
      if (mediasInput !== undefined) {
        await tx.media.deleteMany({ where: { postId: id } });
        if (mediasInput.length > 0) {
          await tx.media.createMany({
            data: mediasInput.map((m, i) => ({
              postId: id,
              url: m.url,
              ordre: m.ordre ?? i, // fallback : l'index dans le tableau
              largeur: m.largeur ?? null,
              hauteur: m.hauteur ?? null,
            })),
          });
        }
      }

      // b. Mise à jour du texte (seulement s'il a été fourni)
      return tx.post.update({
        where: { id },
        data: {
          ...(contenu !== undefined && contenu !== null ? { contenu: contenu.trim() } : {}),
        },
        include: INCLUDES_POST,
      });
    });

    // 7. Réponse : le post complet modifié (le client rafraîchit l'affichage)
    const postSerialise: PostAvecAuteur = serialiserPost(postModifie);

    return NextResponse.json(
      { ok: true, message: "Publication modifiée", donnees: { post: postSerialise } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur PATCH /api/posts/[id] : ", erreur);
    return NextResponse.json({ ok: false, message: "Erreur serveur" }, { status: 500 });
  }
}
