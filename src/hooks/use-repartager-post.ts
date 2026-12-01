// ============================================================================
//  HOOK : useRepartagerPost — gérer l'état du bouton Repost d'un post
//  ⚡(v2.0) — fichier ajouté (étape interactions)
// ----------------------------------------------------------------------------
//  Copie CONSCIENTE du pattern de useAimerPost (lis les deux, compare !) :
//   1. état local : { repartage, nbRepartages } (initialisé depuis le post)
//   2. MAJ OPTIMISTE : on inverse AVANT la réponse du serveur
//   3. ROLLBACK si le serveur refuse
//   4. synchro avec la vérité BDD renvoyée par le serveur
//
//  Pourquoi un hook à part et pas un « useInteraction générique » ?
//  Les deux boutons se ressemblent AUJOURD'HUI, mais le repost va évoluer
//  (menu « Reposter / Citer », apparition dans le fil…). Dupliquer 60 lignes
//  maintenant, c'est la liberté de faire évoluer chacun sans toucher l'autre.
// ============================================================================

"use client";

import { useState } from "react";
import { toast } from "sonner";

interface OptionsUseRepartagerPost {
  postId:            string;
  initialRepartage: boolean; // post.repartageParMoi ?? false
  initialNbRepartages: number; // post.nbRepartages ?? 0
}

export function useRepartagerPost({ postId, initialRepartage, initialNbRepartages }: OptionsUseRepartagerPost) {
  const [repartage, setRepartage] = useState(initialRepartage);
  const [nbRepartages, setNbRepartages] = useState(initialNbRepartages);
  const [enCours, setEnCours] = useState(false);

  /**
   * Bascule le repost SANS TEXTE : repartagé → annulé, annué → repartagé.
   * (Reposter AVEC texte = autre chose : ça crée un nouveau post —
   *  c'est le menu « Citer », pas ce hook.)
   */
  async function basculer() {
    // Garde-fou : ignore les double-clics pendant qu'une requête est en vol
    if (enCours) return;

    // --- 1. Mise à jour OPTIMISTE ---
    setRepartage((precedent) => !precedent);
    setNbRepartages((precedent) => precedent + (repartage ? -1 : 1));
    setEnCours(true);

    try {
      // --- 2. Appel serveur (même sémantique REST que le like) ---
      const reponse = await fetch(`/api/posts/${postId}/repartager`, {
        method: repartage ? "DELETE" : "POST", // « repartage » = état AVANT bascule
        credentials: "include", // ← le cookie JWT !
      });

      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        throw new Error(donnees.message ?? "Erreur serveur");
      }

      // --- 3. Succès : on écrase avec la vérité du serveur ---
      if (donnees.donnees) {
        setRepartage(donnees.donnees.repartageParMoi);
        setNbRepartages(donnees.donnees.nbRepartages);
      }
    } catch {
      // --- 4. Échec : ROLLBACK ---
      setRepartage((precedent) => !precedent);
      setNbRepartages((precedent) => precedent + (repartage ? 1 : -1));
      toast.error("Impossible d'enregistrer le repost. Réessaie.");
    } finally {
      setEnCours(false);
    }
  }

  return { repartage, nbRepartages, enCours, basculer };
}