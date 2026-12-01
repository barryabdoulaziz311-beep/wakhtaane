// ============================================================================
// ⚡(v interract 2.2)  HOOK : useAimerPost — gérer l'état du bouton Like d'un post
// ----------------------------------------------------------------------------
//  POURQUOI UN HOOK CUSTOM ?
//  Le bouton Like doit apparaître à DEUX endroits (CartePost dans le feed,
//  CartePostDetaillee sur la page /post/[id]). Plutôt que de copier-coller
//  la même logique useState + fetch dans les deux composants, on l'extrait
//  dans un hook réutilisable — c'est EXACTEMENT ce que font useState/
//  useEffect de React, sauf que celui-ci est à NOUS.
//
//  Ce hook encapsule :
//   1. l'état local : { aime, nbLikes } (initialisé depuis les données du post)
//   2. la MAJ OPTIMISTE : on inverse le cœur AVANT la réponse du serveur
//      → l'UI réagit instantanément, même si le réseau est lent
//   3. le ROLLBACK : si le serveur dit non, on repasse à l'état précédent
//   4. la synchro : en cas de succès, on écrase avec les compteurs EXACTS
//      renvoyés par le serveur (le compteur optimiste était peut-être faux
//      si quelqu'un d'autre a liké entre-temps)
//
//  Retourne : { aime, nbLikes, enCours, basculer }
// ============================================================================

"use client";

import { useState } from "react";
import { toast } from "sonner";

interface OptionsUseAimerPost {
  postId: string;
  initialAime: boolean;     // post.aimeParMoi ?? false
  initialNbLikes: number;  // post.nbLikes ?? 0
}

export function useAimerPost({postId, initialAime, initialNbLikes}: OptionsUseAimerPost) {
  const [aime, setAime] = useState(initialAime);
  const [nbLikes, setNbLikes] = useState(initialNbLikes);
  const [enCours, setEnCours] = useState(false);

  /**
   * Bascule le like :  aimé → pas aimé, pas aimé → aimé.
   * Appelée par le onClick du bouton coeur.
   */
  async function basculer() {
    // Garde-fou : ignore les double-clics pendant qu'une requête est en vol
    if (enCours) return;

    // ---- 1. Mise à jour OPTIMISTE (on inverse tout de suite) -------
    setAime((precedent) => !precedent); // on inverse le cœur. donc si aimé → pas aimé, si pas aimé → aimé. donc pas ce qui est envoyé au serveur, c'est juste pour l'UI.
    setNbLikes((precedent) => precedent + (aime ? -1 : 1)); // on incrémente ou décrémente le compteur selon l'état précédent. aime = true → on enlève 1, aime = false → on ajoute 1. donc pas ce qui est envoyé au serveur, c'est juste pour l'UI.
    // C'est quoi precedent ? C'est la valeur précédente de l'état. Donc si aime = true, precedent = true, donc on fait precedent + (true ? -1 : 1) = precedent - 1. Donc on décrémente le compteur. Si aime = false, precedent = false, donc on fait precedent + (false ? -1 : 1) = precedent + 1. Donc on incrémente le compteur.
    // mais si on faisait ça classiquement ? on ferait :
    /*    
    if (aime) {
      setNbLikes(nbLikes - 1);
    } else {
      setNbLikes(nbLikes + 1);
    }
    */
   setEnCours(true); // on bloque les double-clics

    try {
        // ---- 2. Requête vers le serveur (POST /api/posts/[id]/like) -------
        // Appel serveur pour basculer le like. Le serveur renvoie l'état exact du post après la bascule (aimeParMoi, nbLikes).
        // Aimer = POST /aimer, annuler = DELETE /aimer (On suit la sémentique
        // REST : créer une ressource = POST, la supprimer = DELETE)
        const reponse = await fetch(`/api/posts/${postId}/aimer`, {
          method: aime ? "DELETE" : "POST", // si aime = true, on envoie DELETE, sinon on envoie POST. "aime" est l'état AVANT la bascule optimiste. Donc si aime = true, on veut annuler le like, donc on envoie DELETE. Si aime = false, on veut aimer le post, donc on envoie POST.
          credentials: "include", // pour envoyer le cookie JWT (authentification). indispensable pour que le serveur sache qui est l'utilisateur.
        });

        const donnees = await reponse.json(); // on récupère la réponse du serveur en JSON. ça contient { aimeParMoi type boolean, nbLikes type number }.

        if (!reponse.ok || !donnees.ok) {
          throw new Error(donnees.message ?? "Erreur serveur");
        }

        // ---- 3. Succès : on écrase avec la vérité du serveur -----
        // Le serveur renvoie {aimeParMoi, nbLikes} recalculés depuis la BDD :
        // c'est LA source de vérité (notre compteur optimiste peut-être faux).
        if (donnees.donnees) {
          setAime(donnees.donnees.aimeParMoi);
          setNbLikes(donnees.donnees.nbLikes);
        }
    } catch {
      // ----- 4. Échec : on repasse à l'état précédent (rollback) -----
      setAime((precedent) => !precedent); // on inverse à nouveau le cœur pour revenir à l'état précédent
      setNbLikes((precedent) => precedent + (aime ? 1 : -1));
      toast.error("Impossible de basculer le like. Vérifiez votre connexion ou réessayez plus tard.");
    } finally {
      setEnCours(false); // on débloque le bouton
    }
  }

  
  return { aime, nbLikes, enCours, basculer };
}