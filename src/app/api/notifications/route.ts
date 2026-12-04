// ============================================================================
//  ⚡(v2.13) API : /api/notifications — la cloche et la page notifications
// ----------------------------------------------------------------------------
//  GET → MES 30 dernières notifications + le nombre de NON LUES :
//        { ok: true, donnees: { notifications: [...], nonLues: number } }
//
//  Chaque notification embarque :
//   - acteur (l'utilisateur qui a fait l'action — avatar, pseudo…)
//   - post   (id + extrait, pour le lien et l'aperçu — null si abonnement)
//   - commentaire (contenu, pour « X a répondu à ton commentaire »)
//
//  Qui peut l'appeler ? N'importe qui — mais sans cookie de connexion on
//  répond 401 : tes notifications ne regardent que toi.
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { NotificationAffichable, ReponseApi } from "@/types";

export async function GET() {
  try {
    // 1. Il faut être connecté : les notifications sont PERSONNELLES
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour voir tes notifications" },
        { status: 401 }
      );
    }

    // 2. Mes notifications, les plus récentes d'abord (30 max — au-delà,
    //    on paginerait, comme le feed ; pas nécessaire pour une beta).
    //    On embarque l'acteur (infos publiques), le post (juste ce dont
    //    l'affichage a besoin) et le commentaire éventuel.
    const notifications = await db.notification.findMany({
      where: { destinataireId: utilisateur.id },
      orderBy: { createdAt: "desc" },
      take: 30,
      include: {
        acteur: {
          select: {
            id: true, pseudo: true, prenoms: true, nom: true,
            couleur: true, initiales: true, imageProfil: true,
          },
        },
        post: { select: { id: true, contenu: true } },
        commentaire: { select: { contenu: true } },
      },
    });

    // 3. Le badge de la cloche : combien de NON lUES ?
    //    (Deux requêtes ? On aurait pu tout charger et filtrer en JS —
    //     mais count() en BDD ne ramène qu'un chiffre : plus propre.)
    const nonLues = await db.notification.count({
      where: { destinataireId: utilisateur.id, lu: false },
    });

    // 4. Sérialisation : Date → ISO string (obligatoire avant JSON),
    //    + l'acteur au format UtilisateurPublic (même forme que partout).
    const notificationsSerialisees: NotificationAffichable[] =
      notifications.map((n) => ({
        id: n.id,
        type: n.type as NotificationAffichable["type"],
        lu: n.lu,
        createdAt: n.createdAt.toISOString(),
        acteur: {
          id: n.acteur.id,
          email: "", // jamais exposé dans une notification
          pseudo: n.acteur.pseudo,
          prenoms: n.acteur.prenoms,
          nom: n.acteur.nom,
          imageProfil: n.acteur.imageProfil,
          couleur: n.acteur.couleur,
          initiales: n.acteur.initiales,
          bio: null,
          createdAt: n.createdAt.toISOString(),
        },
        post: n.post
          ? { id: n.post.id, contenu: n.post.contenu }
          : null,
        commentaire: n.commentaire
          ? { contenu: n.commentaire.contenu }
          : null,
      }));

    return NextResponse.json<
      ReponseApi<{ notifications: NotificationAffichable[]; nonLues: number }>
    >(
      {
        ok: true,
        donnees: { notifications: notificationsSerialisees, nonLues },
      },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/notifications :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
