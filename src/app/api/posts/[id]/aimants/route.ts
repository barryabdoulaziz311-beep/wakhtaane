// ============================================================================
//  ⚡(v2.13) API : /api/posts/[id]/aimants — QUI a aimé cette publication ?
// ----------------------------------------------------------------------------
//  GET → la liste des utilisateurs qui ont aimé le post :
//        { ok: true, donnees: { aimants: UtilisateurPublic[] } }
//
//  C'est la route que la version EN LIGNE utilise pour remplir le modal
//  « Aimé par » (on clique sur le nombre de likes d'un post, la fenêtre
//  liste les gens). Sur ta version LOCALE, cette route n'existe pas :
//  c'est TON exo 14 — les étapes et la requête sont dans
//  EXERCICES-PRATIQUE.md, et ici tu as la solution sous les yeux.
//
//  LA REQUÊTE (la seule vraiment nouvelle) :
//    db.like.findMany({
//      where: { postId: id },
//      include: { utilisateur: { select: CHAMPS_PUBLICS } },
//    })
//  …puis on garde la relation `utilisateur` de chaque ligne. On part de la
//  table Like (une ligne = « cet utilisateur a aimé ce post ») et on
//  embarque QUI — exactement comme l'onglet « Aimés » du profil faisait
//  l'inverse (partir des likes d'un utilisateur, embarquer les posts).
//
//  ⚠️ Le modèle Like n'a pas de createdAt → pas d'ordre « chronologique »
//  possible. On trie par pseudo : déterministe, et l'ordre n'importe pas
//  pour une liste de visages.
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { ReponseApi, UtilisateurPublic } from "@/types";

// Les champs publics d'un utilisateur — la MÊME sélection que partout
// (jamais motDePasse, jamais de champ en trop). La constance de cette
// liste entre les routes, c'est ce qui permet un seul type UtilisateurPublic.
const CHAMPS_PUBLICS = {
  id: true, email: true, pseudo: true, prenoms: true, nom: true,
  imageProfil: true, couleur: true, initiales: true, bio: true, createdAt: true,
} as const;

export async function GET(
  _requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. L'ID du post depuis l'URL
    const { id } = await params;

    // 2. Le post existe ? (sinon : les aimants d'un fantôme…)
    const post = await db.post.findUnique({ where: { id }, select: { id: true } });
    if (!post) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Publication introuvable" },
        { status: 404 }
      );
    }

    // 3. LA requête : les lignes de Like de CE post, avec QUI a aimé
    const lignes = await db.like.findMany({
      where: { postId: id },
      orderBy: { utilisateur: { pseudo: "asc" } },
      include: { utilisateur: { select: CHAMPS_PUBLICS } },
      take: 50, // au-delà de 50 aimants, on tronque (une beta n'a pas
                // besoin de pagination infinie dans un modal)
    });

    // 4. Sérialisation : Date → ISO string pour chaque utilisateur
    //    (le format UtilisateurPublic, celui des avatars partout ailleurs)
    const aimants: UtilisateurPublic[] = lignes.map((l) => ({
      id: l.utilisateur.id,
      email: l.utilisateur.email,
      pseudo: l.utilisateur.pseudo,
      prenoms: l.utilisateur.prenoms,
      nom: l.utilisateur.nom,
      imageProfil: l.utilisateur.imageProfil,
      couleur: l.utilisateur.couleur,
      initiales: l.utilisateur.initiales,
      bio: l.utilisateur.bio,
      createdAt: l.utilisateur.createdAt.toISOString(),
    }));

    return NextResponse.json<ReponseApi<{ aimants: UtilisateurPublic[] }>>(
      { ok: true, donnees: { aimants } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/posts/[id]/aimants :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
