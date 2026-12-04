// ============================================================================
//  HOOK : useReactionPost — l'état des DEUX réactions d'un post
//  (le pouce levé 👍 et le pouce bas 👎)
// ----------------------------------------------------------------------------
//  ⚡(v2.13) — CE HOOK REMPLACE useAimerPost (qui ne gérait que le like).
//  ⚡(v2.13.1) — commentaires only : le « cœur » cité partout est devenu
//  un POUCE LEVÉ 👍 (l'icône a changé, la logique N'A PAS BOUGÉ d'un iota).
//  Même philosophie, deux boutons :
//   1. l'état local   : { aime, desaime, nbLikes, nbDesaimes }
//   2. la MAJ OPTIMISTE : l'UI réagit AVANT la réponse du serveur
//   3. le ROLLBACK      : le serveur dit non → on repasse à l'état précédent
//   4. la synchro       : succès → on écrase avec la vérité BDD renvoyée
//
//  L'EXCLUSION MUTUELLE (façon YouTube/Reddit) :
//   Tu as aimé un post et tu cliques « je n'aime pas » ? Deux choses changent
//   EN MÊME TEMPS : le pouce levé se vide ET le pouce bas se remplit. Un seul des trois
//   états est possible : neutre / j'aime / je n'aime pas.
//   - côté OPTIMISTE  : basculerDesaime() retire le like si besoin (et
//     inversement) — l'utilisateur voit le changement instantanément ;
//   - côté SERVEUR    : /desaimer supprime le Like existant (et /aimer
//     supprime le Desaime) — c'est la BDD qui a le dernier mot.
//
//  Ce hook vit dans les DEUX composants qui affichent des boutons de
//  réaction (CartePost dans le feed, CartePostDetaillee sur /post/[id]) —
//  zéro logique dupliquée, comme au temps de useAimerPost.
//
//  Retourne : { aime, desaime, nbLikes, nbDesaimes, enCours,
//               basculerAime, basculerDesaime }
// ============================================================================

"use client";

import { useState } from "react";
import { toast } from "sonner";

interface OptionsUseReactionPost {
  postId: string;
  initialAime: boolean;        // post.aimeParMoi ?? false
  initialDesaime: boolean;     // post.desaimeParMoi ?? false
  initialNbLikes: number;      // post.nbLikes ?? 0
  initialNbDesaimes: number;   // post.nbDesaimes ?? 0
}

// La « vérité serveur » renvoyée par /aimer et /desaimer — même forme pour
// les deux routes (une seule interface à comprendre).
interface ReponseReaction {
  aimeParMoi: boolean;
  desaimeParMoi: boolean;
  nbLikes: number;
  nbDesaimes: number;
}

export function useReactionPost({
  postId,
  initialAime,
  initialDesaime,
  initialNbLikes,
  initialNbDesaimes,
}: OptionsUseReactionPost) {
  const [aime, setAime] = useState(initialAime);
  const [desaime, setDesaime] = useState(initialDesaime);
  const [nbLikes, setNbLikes] = useState(initialNbLikes);
  const [nbDesaimes, setNbDesaimes] = useState(initialNbDesaimes);
  const [enCours, setEnCours] = useState(false);

  /**
   * Le mécanisme de la bascule : ce qui change OPTIMISTEMENT quand on clique.
   * `versAime` = true → on vient de cliquer le pouce levé ;
   * `versAime` = false → on vient de cliquer le pouce bas.
   */
  function appliquerOptimiste(versAime: boolean) {
    if (versAime) {
      // On AIME : le pouce levé se remplit (+1 si c'était neutre)…
      setNbLikes((precedent) => precedent + (aime ? 0 : 1));
      setAime(true);
      // …et le pouce bas se vide s'il était actif (exclusion !)
      if (desaime) {
        setDesaime(false);
        setNbDesaimes((precedent) => precedent - 1);
      }
    } else {
      // On N'AIME PAS : le pouce se remplit (+1 si c'était neutre)…
      setNbDesaimes((precedent) => precedent + (desaime ? 0 : 1));
      setDesaime(true);
      // …et le pouce levé se vide s'il était actif (exclusion !)
      if (aime) {
        setAime(false);
        setNbLikes((precedent) => precedent - 1);
      }
    }
  }

  /**
   * L'inverse d'appliquerOptimiste : le rollback après un échec serveur.
   * On rejoue la même mécanique depuis l'état APRÈS bascule (d'où les
   * valeurs inversées : si le pouce levé est maintenant plein, il était vide).
   */
  function annulerOptimiste(versAime: boolean) {
    if (versAime) {
      setAime(false);
      setNbLikes((precedent) => precedent - 1);
      if (desaime === false && initialDesaime) {
        // le pouce avait été retiré par l'exclusion → on le rend
        setDesaime(true);
        setNbDesaimes((precedent) => precedent + 1);
      }
    } else {
      setDesaime(false);
      setNbDesaimes((precedent) => precedent - 1);
      if (aime === false && initialAime) {
        setAime(true);
        setNbLikes((precedent) => precedent + 1);
      }
    }
  }

  /**
   * La requête commune aux deux boutons.
   * Aimer/annuler le like   → POST/DELETE /api/posts/[id]/aimer
   * Détester/annuler        → POST/DELETE /api/posts/[id]/desaimer
   * (Sémantique REST : créer une réaction = POST, la retirer = DELETE.)
   */
  async function envoyer(chemin: string, methode: "POST" | "DELETE") {
    const reponse = await fetch(`/api/posts/${postId}/${chemin}`, {
      method: methode,
      credentials: "include", // le cookie JWT dit QUI réagit
    });
    const donnees = await reponse.json();
    if (!reponse.ok || !donnees.ok) {
      throw new Error(donnees.message ?? "Erreur serveur");
    }
    return donnees.donnees as ReponseReaction;
  }

  /**
   * Bascule du POUCE LEVÉ : aimé → neutre, pas aimé → aimé
   * (si un « je n'aime pas » traînait, il disparaît — exclusivité).
   */
  async function basculerAime() {
    if (enCours) return; // garde-fou double-clic
    const etatAvant = aime;
    appliquerOptimiste(true);
    if (etatAvant) {
      // le pouce levé était DÉJÀ plein → re-cliquer = NEUTRALISER (pas rester aimé)
      setAime(false);
      setNbLikes((precedent) => precedent - 1);
    }
    setEnCours(true);
    try {
      const verite = await envoyer("aimer", etatAvant ? "DELETE" : "POST");
      setAime(verite.aimeParMoi);
      setDesaime(verite.desaimeParMoi);
      setNbLikes(verite.nbLikes);
      setNbDesaimes(verite.nbDesaimes);
    } catch {
      // rollback : on reconstruit l'état d'avant le clic
      if (etatAvant) {
        setAime(true);
        setNbLikes((precedent) => precedent + 1);
      } else {
        annulerOptimiste(true);
      }
      toast.error("Impossible d'enregistrer ta réaction. Vérifie ta connexion.");
    } finally {
      setEnCours(false);
    }
  }

  /**
   * Bascule du POUCE BAS : détesté → neutre, pas détesté → détesté
   * (si un like traînait, il disparaît — exclusivité dans l'autre sens).
   */
  async function basculerDesaime() {
    if (enCours) return;
    const etatAvant = desaime;
    appliquerOptimiste(false);
    if (etatAvant) {
      // le pouce était DÉJÀ actif → re-cliquer = NEUTRALISER
      setDesaime(false);
      setNbDesaimes((precedent) => precedent - 1);
    }
    setEnCours(true);
    try {
      const verite = await envoyer("desaimer", etatAvant ? "DELETE" : "POST");
      setAime(verite.aimeParMoi);
      setDesaime(verite.desaimeParMoi);
      setNbLikes(verite.nbLikes);
      setNbDesaimes(verite.nbDesaimes);
    } catch {
      if (etatAvant) {
        setDesaime(true);
        setNbDesaimes((precedent) => precedent + 1);
      } else {
        annulerOptimiste(false);
      }
      toast.error("Impossible d'enregistrer ta réaction. Vérifie ta connexion.");
    } finally {
      setEnCours(false);
    }
  }

  return {
    aime,
    desaime,
    nbLikes,
    nbDesaimes,
    enCours,
    basculerAime,
    basculerDesaime,
  };
}
