// ============================================================================
//  ⚡(v2.13) LIB : notifications — écrire une notification SANS jamais casser
//  l'action qui la déclenche
// ----------------------------------------------------------------------------
//  CE FICHIER EST LE SEUL ENDROIT qui crée des lignes dans la table
//  Notification. Toutes les API routes (aimer, desaimer-non !, commentaires,
//  repartager, posts, abonnements) l'appellent — personne n'écrit une
//  notification à la main. (Même règle que serialiserPost : une logique,
//  un seul endroit.)
//
//  LES TROIS GARANTIES :
//   1. JAMAIS de notification à soi-même — si tu aimes TON post, rien
//      ne s'écrit (la règle d'or, vérifiée ICI, pas dans chaque route) ;
//   2. JAMAIS d'erreur remontée — une notification ratée ne doit pas faire
//      échouer un like qui, lui, a RÉUSSI. On logge et on passe ;
//   3. UNE seule ligne par événement — c'est l'APPELANT qui décide quand
//      appeler (uniquement à la CRÉATION d'une interaction, pas sur un
//      re-clic idempotent).
//
//  TYPES POSSIBLES (voir le modèle Notification dans prisma/schema.prisma) :
//   "like" | "commentaire" | "repost" | "citation" | "abonnement"
// ============================================================================

import { db } from "@/lib/db";

// Le type d'événement — une union de chaînes. Pourquoi pas un enum Prisma ?
// Un simple String + cette union TypeScript suffisent, et le schéma reste
// lisible pour un débutant. (Si un jour tu veux des stats par type, tu
// pourras toujours filtrer avec `where: { type: "like" }`.)
export type TypeNotification =
  | "like"
  | "commentaire"
  | "repost"
  | "citation"
  | "abonnement";

interface OptionsCreerNotification {
  type: TypeNotification;
  destinataireId: string; // celui qui reçoit la notification
  acteurId: string;       // celui qui fait l'action
  postId?: string | null; // le post concerné (null pour un abonnement)
  commentaireId?: string | null; // pour « X a répondu à ton commentaire »
}

/**
 * Crée UNE notification — ou rien si la règle d'or s'y oppose.
 * ⚠️ Ne JAMAIS await cette fonction dans le chemin critique d'une route :
 *    elle est déjà tolérante aux erreurs, et on ne veut pas ralentir un
 *    like de 100 ms parce que la table Notification serait lente.
 */
export async function creerNotification(
  options: OptionsCreerNotification
): Promise<void> {
  try {
    // RÈGLE D'OR : pas de notification à soi-même. C'est ICI qu'elle vit —
    // les routes n'ont même plus besoin d'y penser.
    if (options.destinataireId === options.acteurId) return;

    await db.notification.create({
      data: {
        type: options.type,
        destinataireId: options.destinataireId,
        acteurId: options.acteurId,
        postId: options.postId ?? null,
        commentaireId: options.commentaireId ?? null,
      },
    });
  } catch (erreur) {
    // Garantie n°2 : on avale l'erreur (avec une trace pour déboguer).
    // Le like/commentaire/abonnement a déjà réussi — la notification est
    // un bonus, pas une étape bloquante.
    console.error(
      "[Wakhtâane] Notification non créée (action non annulée) :",
      erreur
    );
  }
}
