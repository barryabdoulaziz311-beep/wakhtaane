// ============================================================================
//  API : /api/utilisateurs/[pseudo]/abonnements — suivre / ne plus suivre
// ----------------------------------------------------------------------------
//  ⚡(v2.2) — fichier ajouté (étape abonnements)
//
//  GET     → l'état du suivi + les compteurs du profil :
//               { jeLeSuis: boolean | null, nbAbonnes, nbAbonnements }
//             null = visiteur non connecté ; true/false = je le suis ou pas.
//             Paramètre optionnel ?liste=abonnes|abonnements → ajoute
//             `utilisateurs` (la liste des profils) — sert à l'exo 11
//             (rendre les compteurs du profil cliquables).
//  POST    → suivre la cible (idempotent : re-cliquer n'est pas une erreur)
//  DELETE  → ne plus suivre (idempotent aussi)
//
//  RAPPEL DU SCHÉMA (prisma/schema.prisma, modèle Abonnement) :
//   - clé primaire composée @@id([abonneId, cibleId]) → impossible de suivre
//     deux fois la même personne : c'est la BDD qui nous protège
//   - abonne = celui qui suit ; cible = celui qui est suivi
//   - l'interdiction « ne pas se suivre soi-même » n'est PAS exprimable en
//     Prisma : c'est le garde-fou du POST ci-dessous qui la gère (l'API
//     vérifie abonneId !== cibleId — voir la note du schéma)
//
//  Même squelette que /api/posts/[id]/aimer : auth → 404 → garde-fous →
//  action idempotente → compteurs recalculés DEPUIS la BDD → réponse.
//  (Comparer les deux fichiers est un bon exercice : on y reconnaît le
//   même « squelette de route » réutilisé.)
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
// ⚡(v2.13) — pour prévenir la personne suivie
import { creerNotification } from "@/lib/notifications";
import type { ReponseApi, UtilisateurPublic } from "@/types";

// ----------------------------------------------------------------------------
//  Helpers locaux
// ----------------------------------------------------------------------------

// Champs publics d'un utilisateur (MÊME sélection que les autres routes :
// jamais motDePasse, jamais de champs en plus)
const CHAMPS_PUBLICS = {
  id: true, email: true, pseudo: true, prenoms: true, nom: true,
  imageProfil: true, couleur: true, initiales: true, bio: true, createdAt: true,
} as const;

/**
 * Les 2 compteurs d'un profil, en parallèle :
 *   nbAbonnes     → ceux qui LE suivent   (où il est la CIBLE)
 *   nbAbonnements → ceux qu'IL suit       (où il est l'ABONNE)
 */
async function compterAbonnements(idUtilisateur: string) {
  const [nbAbonnes, nbAbonnements] = await Promise.all([
    db.abonnement.count({ where: { cibleId: idUtilisateur } }),
    db.abonnement.count({ where: { abonneId: idUtilisateur } }),
  ]);
  return { nbAbonnes, nbAbonnements };
}

// Le résultat d'une ligne Abonnement AVEC la relation qu'on a demandée
// (selon ?liste= : soit abonne, soit cible — jamais les deux)
type UtilisateurPrismaPublic = {
  id: string; email: string; pseudo: string; prenoms: string; nom: string | null;
  imageProfil: string | null; couleur: string; initiales: string;
  bio: string | null; createdAt: Date;
};

/**
 * Sérialise un utilisateur Prisma → UtilisateurPublic (Date → ISO string).
 * (Pour les posts, ce travail est centralisé dans serialisation-post.ts ;
 *  ici un petit helper local suffit — 2 usages seulement.)
 */
function serialiserUtilisateur(u: UtilisateurPrismaPublic): UtilisateurPublic {
  return {
    id: u.id,
    email: u.email,
    pseudo: u.pseudo,
    prenoms: u.prenoms,
    nom: u.nom,
    imageProfil: u.imageProfil,
    couleur: u.couleur,
    initiales: u.initiales,
    bio: u.bio,
    createdAt: u.createdAt.toISOString(),
  };
}

// ----------------------------------------------------------------------------
//  GET — état du suivi + compteurs (+ liste optionnelle)
// ----------------------------------------------------------------------------
export async function GET(
  requete: Request,
  { params }: { params: Promise<{ pseudo: string }> }
) {
  try {
    const { pseudo } = await params;

    // Paramètre optionnel : ?liste=abonnes | ?liste=abonnements
    const url = new URL(requete.url);
    const liste = url.searchParams.get("liste");

    // 1. La cible existe ?
    const cible = await db.utilisateur.findUnique({
      where: { pseudo },
      select: { id: true },
    });
    if (!cible) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Utilisateur introuvable" },
        { status: 404 }
      );
    }

    // 2. Suis-je abonné à la cible ? (null si visiteur non connecté)
    //    Cas particulier : MON propre profil → true par convention (le bouton
    //    « Suivre » n'y est de toute façon jamais affiché, on est « soi-même »)
    const utilisateur = await obtenirUtilisateurCourant();
    let jeLeSuis: boolean | null = null;
    if (utilisateur) {
      if (utilisateur.id === cible.id) {
        jeLeSuis = true;
      } else {
        const existant = await db.abonnement.findUnique({
          where: {
            abonneId_cibleId: { abonneId: utilisateur.id, cibleId: cible.id },
          },
          select: { abonneId: true },
        });
        jeLeSuis = Boolean(existant);
      }
    }

    // 3. Les compteurs (source de vérité : la BDD)
    const { nbAbonnes, nbAbonnements } = await compterAbonnements(cible.id);

    // 4. Liste optionnelle (?liste=abonnes | abonnements)
    //    - abonnes     → les gens qui suivent LA CIBLE (relation abonne)
    //    - abonnements → les gens que la cible SUIT (relation cible)
    //    Deux branches séparées (et pas un include conditionnel) : chaque
    //    requête charge UNE relation précise — plus lisible, bien typé.
    let utilisateurs: UtilisateurPublic[] | undefined;
    if (liste === "abonnes") {
      const lignes = await db.abonnement.findMany({
        where: { cibleId: cible.id },
        orderBy: { createdAt: "desc" },
        include: { abonne: { select: CHAMPS_PUBLICS } },
      });
      utilisateurs = lignes.map((l) => serialiserUtilisateur(l.abonne));
    } else if (liste === "abonnements") {
      const lignes = await db.abonnement.findMany({
        where: { abonneId: cible.id },
        orderBy: { createdAt: "desc" },
        include: { cible: { select: CHAMPS_PUBLICS } },
      });
      utilisateurs = lignes.map((l) => serialiserUtilisateur(l.cible));
    }

    // 5. Réponse
    return NextResponse.json<
      ReponseApi<{
        jeLeSuis: boolean | null;
        nbAbonnes: number;
        nbAbonnements: number;
        utilisateurs?: UtilisateurPublic[];
      }>
    >(
      {
        ok: true,
        donnees: { jeLeSuis, nbAbonnes, nbAbonnements, utilisateurs },
      },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/utilisateurs/[pseudo]/abonnements :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------------
//  POST — suivre la cible
// ----------------------------------------------------------------------------
export async function POST(
  _requete: Request,
  { params }: { params: Promise<{ pseudo: string }> }
) {
  try {
    const { pseudo } = await params;

    // 1. Authentification : suivre exige d'être connecté
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour suivre" },
        { status: 401 }
      );
    }

    // 2. La cible existe ?
    //    ⚡(v2.13) — on charge son id (déjà) : destinataire de la notif.
    const cible = await db.utilisateur.findUnique({
      where: { pseudo },
      select: { id: true },
    });
    if (!cible) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Utilisateur introuvable" },
        { status: 404 }
      );
    }

    // 3. Garde-fou : se suivre soi-même est interdit (non exprimable en
    //    Prisma — c'est ICI que la règle métier vit)
    if (utilisateur.id === cible.id) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Tu ne peux pas te suivre toi-même" },
        { status: 400 }
      );
    }

    // ⚡(v2.13) — NOUVEAU suivi, ou re-clic sur un suivi existant ?
    //    On le sait AVANT l'upsert : seule une PREMIÈRE souscription
    //    mérite une notification (sinon se désabonner puis se réabonner
    //    spammerait l'autre — et re-cliquer « Suivre » par accident aussi).
    const dejaAbonne = await db.abonnement.findUnique({
      where: {
        abonneId_cibleId: { abonneId: utilisateur.id, cibleId: cible.id },
      },
      select: { abonneId: true },
    });

    // 4. Création idempotente — upsert sur la clé composée :
    //    existant → update {} (rien à changer) ; absent → create.
    //    Même logique que le like : re-cliquer n'est pas une erreur, juste
    //    un no-op (l'UI optimiste ne doit pas crasher si 2 clics arrivent
    //    au serveur en même temps).
    await db.abonnement.upsert({
      where: {
        abonneId_cibleId: { abonneId: utilisateur.id, cibleId: cible.id },
      },
      create: { abonneId: utilisateur.id, cibleId: cible.id },
      update: {},
    });

    // ⚡(v2.13) — NOTIFICATION « X s'est abonné à toi » (première fois
    // seulement). Pas de postId : ce type de notif ne mène à aucun post,
    // le clic ouvre le profil de l'acteur (c'est le client qui décide).
    if (!dejaAbonne) {
      await creerNotification({
        type: "abonnement",
        destinataireId: cible.id,
        acteurId: utilisateur.id,
      });
    }

    // 5. Compteurs recalculés DEPUIS la BDD (source de vérité)
    const { nbAbonnes, nbAbonnements } = await compterAbonnements(cible.id);

    return NextResponse.json<
      ReponseApi<{ jeLeSuis: boolean; nbAbonnes: number; nbAbonnements: number }>
    >(
      { ok: true, donnees: { jeLeSuis: true, nbAbonnes, nbAbonnements } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/utilisateurs/[pseudo]/abonnements :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}

// ----------------------------------------------------------------------------
//  DELETE — ne plus suivre
// ----------------------------------------------------------------------------
export async function DELETE(
  _requete: Request,
  { params }: { params: Promise<{ pseudo: string }> }
) {
  try {
    const { pseudo } = await params;

    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour gérer tes abonnements" },
        { status: 401 }
      );
    }

    const cible = await db.utilisateur.findUnique({
      where: { pseudo },
      select: { id: true },
    });
    if (!cible) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Utilisateur introuvable" },
        { status: 404 }
      );
    }

    // Idempotence : on supprime S'IL EXISTE (sinon pas d'erreur non plus)
    await db.abonnement.deleteMany({
      where: { abonneId: utilisateur.id, cibleId: cible.id },
    });

    const { nbAbonnes, nbAbonnements } = await compterAbonnements(cible.id);

    return NextResponse.json<
      ReponseApi<{ jeLeSuis: boolean; nbAbonnes: number; nbAbonnements: number }>
    >(
      { ok: true, donnees: { jeLeSuis: false, nbAbonnes, nbAbonnements } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur DELETE /api/utilisateurs/[pseudo]/abonnements :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
