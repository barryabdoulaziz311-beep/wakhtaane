/*
// ============================================================================
//  PAGE : /post/[id] — détail d'un post + zone commentaires
// ----------------------------------------------------------------------------
//  Affiche :
//   - Le post en grand (avatar, nom, @pseudo, date complète, contenu, images)
//   - Les boutons d'action (like, commentaire, repost, vues) avec compteurs
//   - Une zone « Commentaires » avec un placeholder (les commentaires
//     arriveront à la prochaine étape)
//
//  ⚠️ Cette page est publique (accessible sans connexion) — voir proxy.ts
// ============================================================================

import Link from "next/link";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { BarreHaute } from "@/components/layout/barre-haute";
import { CartePostDetaillee1 } from "@/components/posts/carte-post-detaillee1";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
//import { useState } from "react";

export default async function PagePostDetail(
  { params }: { params: Promise<{ id: string }>; }
  ) {
  // 1. Récupérer l'ID depuis l'URL
  const { id } = await params;

  // 2. Charger le post avec auteur + médias
  const post = await db.post.findUnique({
    where: { id },
    include: {
      auteur: {
        select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true },
      },
      medias: { orderBy: { ordre: "asc" } },
    },
  });

  // 3. Si le post n'existe pas → page 404
  if (!post) {
    notFound();
  }

  // 4. Sérialisation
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

  // 5. Vérifier si l'utilisateur est connecté (page publique)
  const utilisateurCourant = await obtenirUtilisateurCourant();

  // 6. Rendu
  //    Si non connecté → pas de BarreHaute (page publique)
  if (!utilisateurCourant) {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
          <CartePostDetaillee1 post={postSerialise} />
        </main>
      </div>
    );
  }

  // Utilisateur courant sérialisé (pour la BarreHaute)
  const utilisateurCourantPublic: UtilisateurPublic = {
    id: utilisateurCourant.id, email: utilisateurCourant.email, pseudo: utilisateurCourant.pseudo,
    prenoms: utilisateurCourant.prenoms, nom: utilisateurCourant.nom,
    imageProfil: utilisateurCourant.imageProfil, couleur: utilisateurCourant.couleur,
    initiales: utilisateurCourant.initiales, bio: utilisateurCourant.bio,
    createdAt: utilisateurCourant.createdAt.toISOString(),
  };

  return (
    <div className="min-h-screen bg-background">
      <BarreHaute utilisateur={utilisateurCourantPublic}  />
      <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
        <CartePostDetaillee1 post={postSerialise} />
      </main>
    </div>
  );
}
*/

// ⚡(v interract 2.2)
// ============================================================================
//  PAGE : /post/[id] — détail d'un post + zone commentaires
// ----------------------------------------------------------------------------
//  Affiche :
//   - Le post en grand (avatar, nom, @pseudo, date complète, contenu, images)
//   - Les boutons d'action (like, commentaire, repost, vues) avec compteurs
//   - La zone « Commentaires » (chargée côté client par ZoneCommentaires)
//
//  Page PUBLIQUE (accessible sans connexion — voir proxy.ts) : si visiteur,
//  pas de BarreHaute, la zone de saisie de commentaire affiche « connecte-toi ».
// ============================================================================

import { obtenirUtilisateurCourant } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { BarreHaute } from "@/components/layout/barre-haute";
import { CartePostDetaillee } from "@/components/posts/carte-post-detaillee";
import { INCLUDES_POST, serialiserPost } from "@/lib/serialisation-post";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

export default async function PagePostDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // 1. Récupérer l'ID depuis l'URL : MEME POST, meme id et ses COMMENTAIRES
  const { id } = await params;

  // 2. Charger le post avec l'include standard partagé : auteur + médias +
  //    compteurs + post cité (INCLUDES_POST — voir src/lib/serialisation-post.ts)
  const post = await db.post.findUnique({
    where: { id },
    include: INCLUDES_POST,
  });

  // 3. Si le post n'existe pas → page 404
  if (!post) {
    notFound();
  }

  // 3bis. Drapeaux « aimé / détesté / repartagé par moi » (l'utilisateur
  //      connecté est lu en même temps, une seule fois)
  //      ⚡(v2.13) — monDesaime en 3e position (table Desaime, même pattern)
  const utilisateurCourant = await obtenirUtilisateurCourant();

  const [monLike, monDesaime, monRepost] = utilisateurCourant
    ? await Promise.all([
        db.like.findUnique({
          where: { postId_utilisateurId: { postId: id, utilisateurId: utilisateurCourant.id } },
          select: { postId: true },
        }),
        db.desaime.findUnique({
          where: { postId_utilisateurId: { postId: id, utilisateurId: utilisateurCourant.id } },
          select: { postId: true },
        }),
        db.repost.findUnique({
          where: { postId_utilisateurId: { postId: id, utilisateurId: utilisateurCourant.id } },
          select: { postId: true },
        }),
      ])
    : [null, null, null];

  // 4. Sérialisation via le sérialiseur partagé (compteurs + drapeaux
  //    + citation — même format que le feed et les API)
  const postSerialise: PostAvecAuteur = serialiserPost(post, {
    aimeParMoi: Boolean(monLike),
    desaimeParMoi: Boolean(monDesaime), // ⚡(v2.13)
    repartageParMoi: Boolean(monRepost),
  });

  // 5. Rendu
  //    Si non connecté → pas de BarreHaute (page publique)
  if (!utilisateurCourant) {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
          <CartePostDetaillee post={postSerialise} utilisateur={null} />
        </main>
      </div>
    );
  }

  // Utilisateur courant sérialisé (pour la BarreHaute + zone commentaires)
  const utilisateurCourantPublic: UtilisateurPublic = {
    id: utilisateurCourant.id, email: utilisateurCourant.email, pseudo: utilisateurCourant.pseudo,
    prenoms: utilisateurCourant.prenoms, nom: utilisateurCourant.nom,
    imageProfil: utilisateurCourant.imageProfil, couleur: utilisateurCourant.couleur,
    initiales: utilisateurCourant.initiales, bio: utilisateurCourant.bio,
    createdAt: utilisateurCourant.createdAt.toISOString(),
  };

  return (
    <div className="min-h-screen bg-background">
      <BarreHaute utilisateur={utilisateurCourantPublic}  />
      <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
        <CartePostDetaillee post={postSerialise} utilisateur={utilisateurCourantPublic} />
      </main>
    </div>
  );
}
