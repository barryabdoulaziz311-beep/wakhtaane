// ============================================================================
//  HOOK : useAbonnement — gérer l'état du bouton « Suivre » d'un profil
// ----------------------------------------------------------------------------
//  ⚡(v2.2) — fichier ajouté (étape abonnements)
//
//  Copie délibérée du schéma de useAimerPost (et de useRepartagerPost) :
//  c'est le TROISIÈME hook du projet qui suit ce squelette — à ce stade,
//  tu devrais le reconnaître les yeux fermés :
//   1. état local initialisé depuis les données du serveur (props)
//   2. MAJ OPTIMISTE : le bouton change AVANT la réponse du serveur
//   3. ROLLBACK si le serveur dit non
//   4. synchro avec les compteurs EXACTS renvoyés par le serveur
//
//  Deux différences notables avec le like :
//   - on cible un PSEUDO (l'URL de la route est /api/utilisateurs/[pseudo]/
//     abonnements) et non un id de post
//   - le compteur affiché (nbAbonnes) est celui du profil VISITÉ — le
//     nombre d'abonnements de la cible, lui, ne bouge pas quand JE clique
// ============================================================================

"use client";

import { useState } from "react";
import { toast } from "sonner";

interface OptionsUseAbonnement {
  pseudo:            string;  // le @pseudo du profil VISITEE
  initialAbonne:     boolean; // profil.abonneParMoi ?? false
  initialNbAbonnes:  number;  // compteurs.nbAbonnes du profil
}


export function useAbonnement({pseudo, initialAbonne, initialNbAbonnes}: OptionsUseAbonnement) {
  const [abonne, setAbonne] = useState(initialAbonne);
  const [nbAbonnes, setNbAbonnes] = useState(initialNbAbonnes);
  const [enCours, setEnCours] = useState(false);

  /**
   * Bascule le suivi : abonné -> non abonné, non abonné -> abonné.
   * Appelée par le onClick du bouton "Suivre / Suivi".
   */
  async function basculer() {
     // Garde-fou : ignore les double-clics pendant qu'une requête est en vol
    if (enCours) return;

    // --- 1. Mise à jour OPTIMISTE (le bouton change immédiatement) ---
    setAbonne((precedent) => !precedent); // different de precedent false/true
    setNbAbonnes((precedent) => precedent + (abonne ? -1 : 1));
    setEnCours(true); // bloquer les doubles-clics

    try {
      // ---- 2. Appel serveur -------
      // Suivre = POST, ne plus suivre = DELETE (même sémantique REST que
      // le like et le repost : créer la liaison = POST, l'effacer = DELETE)
      const reponse = await fetch(`/api/utilisateurs/${pseudo}/abonnements`, {
        method: abonne ? "DELETE" : "POST", // <- "abonne" = l'état AVANT bascule
        credentials: "include", // indispensable pour envoyer le cookie JWT !
      });
  
    const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        throw new Error(donnees.message ?? "Erreur serveur");
      }

      // --- 3. Succès : on écrase avec la vérité du serveur ---
      // (recalculée depuis la BDD — notre compteur optimiste peut être faux
      //  si quelqu'un d'autre s'est abonné entre-temps)
      if (donnees.donnees) {
        setAbonne(donnees.donnees.jeLeSuis);
        setNbAbonnes(donnees.donnees.nbAbonnes);
      }
    } catch {
      // --- 4. Échec : ROLLBACK vers l'état d'avant la bascule ---
      setAbonne((precedent) => !precedent);
      setNbAbonnes((precedent) => precedent + (abonne ? 1 : -1));
      toast.error("Impossible d'enregistrer ton abonnement. Réessaie.");
    } finally {
      setEnCours(false);
    }
  }

  return { abonne, nbAbonnes, enCours, basculer };
}