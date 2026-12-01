// ============================================================================
//  API : /api/utilisateurs/[pseudo] — GET profil public d'un utilisateur
// ----------------------------------------------------------------------------
//  Renvoie :
//   - Infos publiques de l'utilisateur (id, pseudo, prenoms, nom, bio, imageProfil...)
//   - Ses 20 derniers posts (avec auteur + médias)
//   - Compteurs : nbPosts, nbAbonnes (0 pour l'instant), nbAbonnements (0 pour l'instant)
//
//  ⚠️ Ce que je NOTE POUR PLUS TARD :
//   - Les compteurs nbAbonnes / nbAbonnements sont à 0 car le modèle Abonnement
//     n'existe pas encore en BDD. Quand on l'ajoutera, on fera :
//       nbAbonnes: await db.abonnement.count({ where: { cibleId: user.id } })
//       nbAbonnements: await db.abonnement.count({ where: { abonneId: user.id } })
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { ReponseApi, PostAvecAuteur, UtilisateurPublic } from "@/types";

// Type de la réponse renvoyée par cette API
interface ProfilPublic {
  utilisateur: UtilisateurPublic;
  posts: PostAvecAuteur[];
  compteurs: {
    nbPosts: number;
    nbAbonnes: number;     // 0 pour l'instant
    nbAbonnements: number; // 0 pour l'instant
  };
}

export async function GET(
  _requete: Request,
  { params }: { params: Promise<{ pseudo: string }> }
) {
  try {
    // 1. Récupérer le pseudo depuis l'URL
    // Next.js 16 : params est une Promise (à await)
    const { pseudo } = await params;

    // 2. Chercher l'utilisateur par son pseudo
    const utilisateur = await db.utilisateur.findUnique({
      where: { pseudo },
      select: {
        id: true, email: true, pseudo: true, prenoms: true, nom: true,
        imageProfil: true, couleur: true, initiales: true, bio: true, createdAt: true,
      },
    });

    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Utilisateur introuvable" },
        { status: 404 }
      );
    }

    // 3. Récupérer les 20 derniers posts de cet utilisateur
    const posts = await db.post.findMany({
      where: { auteurId: utilisateur.id },
      orderBy: { createdAt: "desc" },
      take: 20,
      include: {
        auteur: {
          select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true },
        },
        medias: { orderBy: { ordre: "asc" } },
      },
    });

    // 4. Compter le nombre total de posts
    const nbPosts = await db.post.count({ where: { auteurId: utilisateur.id } });

    // 5. Sérialisation (Date → ISO string)
    const utilisateurPublic: UtilisateurPublic = {
      id: utilisateur.id, email: utilisateur.email, pseudo: utilisateur.pseudo,
      prenoms: utilisateur.prenoms, nom: utilisateur.nom,
      imageProfil: utilisateur.imageProfil, couleur: utilisateur.couleur,
      initiales: utilisateur.initiales, bio: utilisateur.bio,
      createdAt: utilisateur.createdAt.toISOString(),
    };

    const postsSerialises: PostAvecAuteur[] = posts.map((p) => ({
      id: p.id,
      contenu: p.contenu,
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
      auteur: {
        id: p.auteur.id, email: "", pseudo: p.auteur.pseudo, prenoms: p.auteur.prenoms,
        nom: p.auteur.nom, imageProfil: p.auteur.imageProfil, couleur: p.auteur.couleur,
        initiales: p.auteur.initiales, bio: null, createdAt: p.createdAt.toISOString(),
      },
      medias: p.medias.map((m) => ({
        id: m.id, url: m.url, ordre: m.ordre, largeur: m.largeur, hauteur: m.hauteur,
      })),
    }));

    // 6. Réponse
    return NextResponse.json<ReponseApi<ProfilPublic>>(
      {
        ok: true,
        donnees: {
          utilisateur: utilisateurPublic,
          posts: postsSerialises,
          compteurs: {
            nbPosts,
            nbAbonnes: 0,     // TODO étape follow
            nbAbonnements: 0, // TODO étape follow
          },
        },
      },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/utilisateurs/[pseudo]:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
