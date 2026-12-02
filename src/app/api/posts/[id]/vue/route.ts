// ============================================================================
//  ⚡(v2.8) : API : /api/posts/[id]/vue — enregistrer une vue sur un post
// ----------------------------------------------------------------------------
//  POST → crée une ligne dans VuePost SI c'est la première vue de CET
//  utilisateur sur CE post, et incrémente Post.vues dans ce cas seulement.
//
//  DÉDOUBLONNAGE (le cœur du système, géré par la BDD) :
//   - la contrainte @@unique([postId, utilisateurId]) du modèle VuePost
//     garantit qu'un couple n'existe qu'une seule fois ;
//   - si la ligne existe déjà, Prisma lève le code P2002 (« unique
//     constraint violation ») → on répond « déjà vue » SANS incrémenter :
//     scroller 50 fois le même post ne fera jamais 50 vues.
//   - la réponse contient TOUJOURS le compteur exact → le client affiche
//     la vérité BDD, exactement comme pour les likes.
//
//  (Pas de DELETE : une vue ne « se retire » pas. Et pas de route GET :
//   le compteur voyage déjà avec chaque post sérialisé, champ nbVues.)
//
//  RÉPONSE (200) : { ok: true, donnees: { dejaVue: boolean, vues: number } }
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi } from "@/types";

export async function POST(
  _requete: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. L'ID du post depuis l'URL (Next.js 16 : params est une Promise)
    const { id } = await params;

    // 2. Une vue s'attribue à quelqu'un : connexion exigée.
    //    (Les visiteurs anonymes ne sont pas comptés — choix assumé, voir
    //     le modèle VuePost dans prisma/schema.prisma.)
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Connecte-toi pour que ta vue soit comptée" },
        { status: 401 }
      );
    }

    // 3. Le post existe-t-il ? (garde-fou, même raison que sur /aimer :
    //    sinon la création échouerait en erreur de clé étrangère → 500 opaque)
    const post = await db.post.findUnique({
      where: { id },
      select: { vues: true },
    });
    if (!post) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Publication introuvable" },
        { status: 404 }
      );
    }

    // 4. Première vue ? On tente la création :
    //    - ça passe  → c'était la première vue de cet utilisateur ;
    //    - P2002     → il l'avait déjà vue → rien à incrémenter.
    let dejaVue = false;
    try {
      await db.vuePost.create({
        data: { postId: id, utilisateurId: utilisateur.id },
      });
    } catch (erreur) {
      if ((erreur as { code?: string }).code === "P2002") {
        dejaVue = true; // doublon : la BDD dit non, on l'écoute
      } else {
        throw erreur; // une vraie erreur → remonte au catch général (500)
      }
    }

    // 5. Première vue → on incrémente le compteur dénormalisé Post.vues.
    //    ({ increment: 1 } plutôt que vues + 1 : c'est la BDD qui fait le
    //     calcul — si deux utilisateurs voient le post en même temps, chaque
    //     increment s'applique bien à la valeur à jour.)
    let vues = post.vues;
    if (!dejaVue) {
      const postMAJ = await db.post.update({
        where: { id },
        data: { vues: { increment: 1 } },
        select: { vues: true },
      });
      vues = postMAJ.vues;
    }

    // 6. Réponse : le compteur exact (source de vérité) + l'info « première
    //    vue ou non » (pratique pour déboguer côté client)
    return NextResponse.json<ReponseApi<{ dejaVue: boolean; vues: number }>>(
      { ok: true, donnees: { dejaVue, vues } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/posts/[id]/vue :", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
