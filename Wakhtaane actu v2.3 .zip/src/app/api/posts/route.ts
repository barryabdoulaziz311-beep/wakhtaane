// ============================================================================
//  API ROUTE : /api/posts
// ----------------------------------------------------------------------------
//  GET  : liste paginée des posts (feed), triés par date décroissante.
//  POST : crée un nouveau post (texte + images)
//
//  ⚙️  Le POST nécessite un utilisateur connecté (cookie JWT).
//      Le GET est public (n'importe qui peut lire le feed).
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi, PostAvecAuteur, UtilisateurPublic } from "@/types";
import { INCLUDES_POST, serialiserPost } from "@/lib/serialisation-post";

// ----------------------------------------------------------------------------
//  GET /api/posts?page=1&limite=10
// Récupère une "page" de posts (pagination) du plus récent au plus ancien
//
//  Étape interactions : le GET renvoie AUSSI les compteurs (nbLikes,
//  nbCommentaires, nbRepartages) via _count, ET les drapeaux aimeParMoi /
//  repartageParMoi de l'utilisateur connecté (2 requêtes, pas de N+1).
// ----------------------------------------------------------------------------

export async function GET(requete: Request) {
  try {
    // --- Lecture des paramètres de pagination ---
    // requete.url contient l'URL complète, ex: http://localhost:3000/api/posts?page=2&limite=10
    // new URL() découpe cette URL en morceaux
    // url.searchParams.get("page") extrait la valeur après "?page="
    const url = new URL(requete.url) //url de la requête

    // page : numéro de page (1 par défaut). Math.max(1, ...) garantit qu'on est au moins à la page 1
    const page = Math.max(1, Number(url.searchParams.get("page") ?? "1")); //url.searchParams.get("page") récupère la valeur du paramètre page dans l’URL. Si ce paramètre n’existe pas, get("page") renvoie null. Math.max(1, ...) garantit que page vaut au moins 1

    // limite : nombre de posts par page (10 par défaut)
    // Math.max(1, ...) : au moins 1 post par page
    // Math.min(50, ...) : au plus 50 posts par page (sécurité : éviter de tout charger d'un coup)
    const limite = Math.min(50, Math.max(1, Number(url.searchParams.get("limite") ?? "10"))); //max(1, ...) garantit que la valeur est AU MOINS 1 (pas 0 ou negatif). ET Math.min(50, ...)
                //Math.min(50,...)  ↑ 50 posts max. plafonne la valeur à 50 MAXIMUM (pas plus de 50 posts par requête) (sécurité)
    const nbPostASauter = (page - 1) * limite; ///api/posts?page=2&limite=10, ex: limite = 10 et page = 2; (page - 1) = 1, sauter 10 posts, prendre 10 (posts 10 à 19 et non 20 dûe à page - 1)

    //Donc dans la demande BD, au 1er on fait page(1) - 1 = 0 * limite(10) = 0, on saute 0,
    //limite Math.min(50...) max 50 à retourner/prendre (dans url ?limite=valeur), et Math.max(1... au moins 1, Number renvoie la val recuperer à searchParams.get("limite") à un nb)

    /*
    // Récupération des posts avec leur auteur et leurs médias
    // - orderBy: createdAt desc → du plus récent au plus ancien
    // - skip: aSkipper → saute les posts des pages précédentes
    // - take: limite → prend seulement `limite` posts
    const posts = await db.post.findMany({
      orderBy: { createdAt: "desc" }, // du plus récent au plus ancien
      skip: nbPostASauter,
      take: limite, //prend le nb de valeur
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
    */


    // ⚡(v interract 2.2)
   // Récupération des posts avec leur auteur, leurs médias, leurs compteurs
    // ET le post cité (INCLUDES_POST = include standard partagé — voir
    // src/lib/serialisation-post.ts : une seule définition pour tout le site).
    // - orderBy: createdAt desc → du plus récent au plus ancien
    // - skip: aSkipper → saute les posts des pages précédentes
    // - take: limite → prend seulement `limite` posts
    const posts = await db.post.findMany({
      orderBy: {createdAt: "desc"}, // du plus récent au plus ancien
      skip: nbPostASauter,
      take: limite, // prend le nb de valeur
      include: INCLUDES_POST,
    });

    // --- Drapeaux « aimé / repartagé PAR MOI » ------------------------------
    // Si un utilisateur est connecté, on charge SES likes et SES reposts pour
    // les posts de la page uniquement (postId: { in: [...] }) → 2 requêtes
    // au total, quel que soit le nombre de posts. Faire 1 requête par post
    // serait le fameux problème « N+1 » : 20 posts = 20 requêtes en plus !
    const utilisateur = await obtenirUtilisateurCourant();

    const idsPosts = posts.map((p) => p.id)
     // Promise.all : les 2 requêtes partent EN PARALLÈLE, on attend les deux
    const [mesLikes, mesReposts] = await Promise.all([
      utilisateur
        ? db.like.findMany({
          where: {utilisateurId: utilisateur.id, postId: {in: idsPosts}},
          select: {postId:true}, // on ne sélectionne QUE la colonne utile
        })
        : Promise.resolve([]), // non connecté → tableau vide (même type)

      utilisateur
        ? db.repost.findMany({
          where: { utilisateurId: utilisateur.id, postId: { in: idsPosts } },
            select: { postId: true },
        })
        : Promise.resolve([]),
    ]);

    // Set : test d'appartenance en O(1) → idsAimes.has(postId) est instantané
    const idsAimes = new Set(mesLikes.map((l) => l.postId));
    const idsRepartages = new Set(mesReposts.map((r) => r.postId));

    // Sérialisation : Dates → ISO strings (via le sérialiseur partagé,
    // qui gère AUSSI le post cité — même format dans tout le site).
    const postsSerialises: PostAvecAuteur[] = posts.map((p) =>
      serialiserPost(p, {
        aimeParMoi: idsAimes.has(p.id),
        repartageParMoi: idsRepartages.has(p.id),
      })
    );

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

    // Validation : contenu requis, non vide, max 500 caractères
    // Un post doit avoir soit du texte, soit au moins une image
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
    if (mediasInput && mediasInput.length > 4) { //Pas plus de 4 images
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { medias: "Maximum 4 images par post" } },
        { status: 400 }
      );
    }

    // ⚡(v interract 2.2) 3bis. Citation : le post cité existe-t-il ?
    //      (null/undefined → simple post sans citation, on ne touche à rien)
    let postCite: { id: string } | null = null;  // on ne récupère que l'id, pas besoin du reste
    if (citePostId) {
      postCite = await db.post.findUnique({
        where: {id: citePostId},
        select: {id: true},
      });
      if (!postCite) {
        return NextResponse.json<ReponseApi>(
          { ok: false, erreurs: { citePostId: "La publication citée est introuvable" } },
          { status: 404 }
        );
      }
    }

    /*
    // 4. Création du post AVEC les médias en une seule requête Prisma
    // Prisma permet de créer les enregistrements liés en même temps que le parent
    // grace à "create" dans la relation "medias"
    const nouveauPost = await db.post.create({
      data: {
        contenu: contenu?.trim() ?? "",
        auteurId: utilisateur.id,
        //Si on a des médias, on les crée en même temps que le post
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
        medias: { orderBy: { ordre: "asc" }},
      },
    });
    */
   // ⚡(v interract 2.2) 4. Création du post AVEC les médias en une seule requête Prisma
    // Prisma permet de créer les enregistrements liés en même temps que le parent
    // grace à "create" dans la relation "medias"
    const nouveauPost = await db.post.create({
      data: {
        contenu: contenu?.trim() ?? "",
        auteurId: utilisateur.id,
        // Citation éventuelle (repost AVEC texte) : on relie le nouveau post
        // au post d'origine. Si le post d'origine est un jour supprimé, la
        // BDD passera citePostId à null (onDelete: SetNull — voir le schéma).
        citePostId: postCite?.id ?? null,
        //Si on a des médias, on les crée en même temps que le post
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

    /*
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
    */
   // ⚡(v interract 2.2)
   // 5. Sérialisation (sérialiseur partagé — gère la citation incluse)
    //    et réponse 201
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
