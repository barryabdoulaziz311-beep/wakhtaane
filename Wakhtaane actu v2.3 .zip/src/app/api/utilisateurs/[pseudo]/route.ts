// ============================================================================
//  API : /api/utilisateurs/[pseudo] — GET profil public d'un utilisateur
// ----------------------------------------------------------------------------
//  Renvoie :
//   - Infos publiques de l'utilisateur (id, pseudo, prenoms, nom, bio, imageProfil...)
//   - Ses 20 derniers posts (avec auteur + médias)
//   - Compteurs : nbPosts, nbAbonnes, nbAbonnements ⚡(v2.2 — réels désormais)
//   - abonneParMoi ⚡(v2.2) — l'utilisateur connecté suit-il ce profil ?
//     (null si non connecté)
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi, PostAvecAuteur, UtilisateurPublic, ProfilPublic } from "@/types";


export async function GET(_requete: Request, { params }: {params: Promise<{pseudo: string}> } ) {
  try {
    //1. Récupérer le pseudo depuis l'URL
    // Next.js 16 : params est une Promise (à await)
    const { pseudo } = await params;
    //2. Chercher l'utilisateur par son pseudo
    const utilisateur = await db.utilisateur.findUnique({
      where: {pseudo},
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

    //3. Récupérer les 20 derniers posts de cet utilisateur
    const posts = await db.post.findMany({
      where: { auteurId: utilisateur.id },
      orderBy: { createdAt: "desc" },
      take: 20,
      include: {
        auteur: {
          select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true },
        },
        medias: {orderBy: {ordre: "asc"}},
      },
    });

    const nbPosts = await db.post.count({where: {auteurId: utilisateur.id } });

    // ⚡(v2.2) — étape abonnements : compteurs RÉELS (l'ancien TODO « A
    // faire » est réglé). Promise.all → les 2 count partent en parallèle :
    //   nbAbonnes     → ceux qui le suivent   (où il est la CIBLE)
    //   nbAbonnements → ceux qu'il suit       (où il est l'ABONNE)
    const [nbAbonnes, nbAbonnements] = await Promise.all([
      db.abonnement.count({ where: { cibleId: utilisateur.id } }),
      db.abonnement.count({ where: { abonneId: utilisateur.id } }),
    ]);

    // ⚡(v2.2) — état du suivi pour le visiteur connecté (null si non
    // connecté ; sur SON propre profil → true par convention, le bouton
    // « Suivre » n'est de toute façon jamais affiché)
    const utilisateurCourant = await obtenirUtilisateurCourant();
    let abonneParMoi: boolean | null = null;
    if (utilisateurCourant) {
      if (utilisateurCourant.id === utilisateur.id) {
        abonneParMoi = true;
      } else {
        const existant = await db.abonnement.findUnique({
          where: {
            abonneId_cibleId: { abonneId: utilisateurCourant.id, cibleId: utilisateur.id },
          },
          select: { abonneId: true },
        });
        abonneParMoi = Boolean(existant);
      }
    }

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
            nbAbonnes,     // ⚡(v2.2) — vrais compteurs (avant : 0 en dur)
            nbAbonnements, // ⚡(v2.2) — orthographe alignée : « nbAbonnementS »
          },
          abonneParMoi, // ⚡(v2.2) — pour le bouton « Suivre »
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