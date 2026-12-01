// ============================================================================
//  HOOK : useUploadImages — l'upload d'images d'un composeur, SANS duplication
// ----------------------------------------------------------------------------
//  ⚡(v2.3) — fichier AJOUTÉ.
//
//  POURQUOI CE HOOK ? Réponse à la question « pourquoi ne pas réutiliser le
//  composeur de post ? » : c'est exactement ce qu'on fait, mais proprement.
//  Le ComposeurModal contenait déjà toute la logique d'upload (sélection,
//  envoi vers /api/upload/post-images, aperçus, retrait). Plutôt que de la
//  COPIER dans le composeur de citation (deux fois le même code = deux fois
//  les bugs à corriger), on l'EXTRAIT ici une bonne fois. Résultat :
//
//    ComposeurModal  (post simple)      ─┐
//                                        ├─→ useUploadImages()  ← une seule
//    ActionsRepost   (citation)         ─┘        définition de la logique
//
//  Un hook React custom = une fonction qui utilise useState/useRef en
//  interne et RENVOIE un petit sac d'états + de fonctions. Le composant
//  qui l'appelle n'a plus qu'à brancher l'UI. Même philosophie que
//  use-aimer-post / use-repartager-post : le cerveau d'un côté, le style
//  de l'autre.
//
//  CE QUE LE HOOK GÈRE (tout ce qui était inline dans ComposeurModal) :
//    - la liste des medias déjà chargés (état)
//    - le spinner de chargement (état)
//    - la <ref> vers l'input file caché (pour l'ouvrir via un bouton)
//    - gererSelectionImages(e) : envoie les fichiers à l'API d'upload
//    - retirerMedia(index)    : retire une image de la liste (le X de l'aperçu)
//    - reinitialiser()         : vide tout (après publication)
// ============================================================================

"use client";

import { useState, useRef } from "react";
import type { ChangeEvent } from "react";
import { toast } from "sonner";

// Un média « temporaire » : uploadé sur le serveur, mais pas encore publié
// (pas encore rattaché à un post). Dès la publication, POST /api/posts
// transforme ces informations en lignes de la table Media.
export interface MediaTemporaire {
  url: string; // /uploads/posts/xxx.webp
  largeur: number | null; // dimensions finales (après resize par sharp)
  hauteur: number | null;
}

// Réponse attendue de POST /api/upload/post-images (voir la route)
interface ReponseUpload {
  ok: boolean;
  message?: string;
  donnees?: { medias: MediaTemporaire[] };
}

/**
 * Hook d'upload d'images pour les composeurs (post + citation).
 *
 * @param maxImages plafond d'images par publication (4, comme l'API)
 */
export function useUploadImages(maxImages = 4) {
  // Liste des images déjà chargées (elles s'affichent en aperçus)
  const [medias, setMedias] = useState<MediaTemporaire[]>([]);
  // true pendant que les fichiers partent vers le serveur (spinner)
  const [chargementEnCours, setChargementEnCours] = useState(false);
  // Pointeur vers l'<input type="file"> CACHÉ du composeur. Pourquoi caché ?
  // Parce qu'on veut un BEL input (notre bouton 📷 stylé) qui déclenche le
  // vilain input natif : inputRef.current.click() simule le clic dessus.
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Déclenché par l'événement onChange de l'input file (l'utilisateur vient
   * de choisir ses fichiers). Les envoie à /api/upload/post-images.
   */
  async function gererSelectionImages(e: ChangeEvent<HTMLInputElement>) {
    // e.target.files : FileList (pas un vrai tableau) → Array.from pour
    // pouvoir utiliser .length / .slice / map
    const fichiers = Array.from(e.target.files ?? []);
    if (fichiers.length === 0) return; // annulé dans le sélecteur

    // Combien peut-on encore ajouter avant de dépasser le plafond ?
    const restant = maxImages - medias.length;
    if (restant <= 0) {
      toast.error(`Maximum ${maxImages} images par publication`);
      return;
    }

    // Si l'utilisateur en a sélectionné trop d'un coup : on ne prend que
    // les premières (slice), et on le prévient — jamais d'échec silencieux.
    const aUploader = fichiers.slice(0, restant);
    if (fichiers.length > restant) {
      toast.warning(`Seules les ${restant} premières ont été prises (max ${maxImages})`);
    }

    setChargementEnCours(true);
    try {
      // FormData = le format des formulaires HTML classiques (multipart).
      // Pas de Content-Type à préciser : le navigateur le pose lui-même,
      // avec la « frontière » qui sépare les fichiers — le copier à la main
      // est une erreur classique.
      const formData = new FormData();
      aUploader.forEach((f) => formData.append("images", f));

      const reponse = await fetch("/api/upload/post-images", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const donnees: ReponseUpload = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        toast.error(donnees.message ?? "Erreur lors du chargement des images");
        return;
      }

      // Succès : on AJOUTE aux images existantes (fonction de mise à jour :
      // on part de l'ancienne liste, on concatène les nouvelles)
      setMedias((ancien) => [...ancien, ...(donnees.donnees?.medias ?? [])]);
      toast.success(`${aUploader.length} image(s) ajoutée(s)`);
    } catch {
      toast.error("Impossible de contacter le serveur");
    } finally {
      setChargementEnCours(false);
      // On vide l'input pour pouvoir RE-sélectionner le même fichier :
      // sinon, choisir « photo.png », le retirer, puis le re-choisir ne
      // déclenche PAS onChange (valeur inchangée pour le navigateur !)
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  /** Retire l'image n° `index` de la liste (clic sur le X d'un aperçu). */
  function retirerMedia(index: number) {
    // filter garde tout SAUF l'index visé (le _ = « on ignore cette valeur »)
    setMedias((ancien) => ancien.filter((_, i) => i !== index)); //On aurait pu écrire (_media, i) ou (media, i)
  }

  /** Vide tout — appelé après une publication réussie (ou une annulation). */
  function reinitialiser() {
    setMedias([]);
    if (inputRef.current) inputRef.current.value = "";
  }

  // Le « sac » que le composant déstructure :
  //   const { medias, chargementEnCours, inputRef, ... } = useUploadImages()
  return {
    medias,
    chargementEnCours,
    inputRef,
    gererSelectionImages,
    retirerMedia,
    reinitialiser,
  };

}