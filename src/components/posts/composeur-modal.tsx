// ============================================================================
//  COMPOSANT : ComposeurModal — fenêtre modale pour créer un post
// ----------------------------------------------------------------------------
//  Structure (demandée par l'utilisateur) :
//   ┌─────────────────────────────────────────┐
//   │ [X] (fermer)               (en-tête)     │
//   ├─────────────────────────────────────────┤
//   │ [Avatar] Prénom Nom @pseudo              │  ← info user
//   │                                          │
//   │ [Textarea : "Que veux-tu partager ?"]    │  ← champ de saisie
//   │                                          │
//   │ [Previews des images si uploadées]       │  ← miniatures
//   ├─────────────────────────────────────────┤
//   │ 123  [📷]              [Publier]          │  ← compteur + upload + bouton
//   └─────────────────────────────────────────┘
//
//  Flux d'upload des images :
//   1. L'utilisateur clique sur l'icône 📷 → ouvre le sélecteur de fichiers
//   2. L'utilisateur sélectionne 1 à 4 images
//   3. Les images sont immédiatement uploadées vers /api/upload/post-images
//   4. Le serveur sauvegarde les fichiers dans public/uploads/posts/
//   5. Le serveur renvoie les URLs publiques
//   6. Les previews s'affichent dans le modal
//   7. L'utilisateur peut retirer une image (X sur la preview)
//   8. Au clic sur "Publier" : on envoie { contenu, medias } à /api/posts
//   9. Le serveur crée le Post + les Media en BDD
//  10. On ferme le modal + router.refresh() → le post apparaît dans le feed
//
//  ⚡(v2.3) — REFACTORING : la logique d'upload (étapes 1 à 7) vit désormais
//      dans le hook partagé useUploadImages (src/hooks/use-upload-images.ts)
//      et la grille d'aperçus dans le composant PreviewsMedias. Ce fichier
//      ne garde que SON rôle : l'UI du modal de publication. Le composeur
//      de CITATION (menu-repost.tsx) utilise exactement les mêmes briques —
//      une seule logique pour les deux, plus de duplication.
// ============================================================================

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import type { UtilisateurPublic } from "@/types";
// ⚡(v2.3) — imports des briques partagées (hook + previews)
import { useUploadImages } from "@/hooks/use-upload-images";
import { PreviewsMedias } from "@/components/posts/previews-medias";

// --- Constantes ---
const MAX_CARACTERES = 500; // max 500 caractères de texte
const MAX_IMAGES = 4; // max 4 images par post

interface ComposeurModalProps {
  utilisateur: UtilisateurPublic;
  ouvert: boolean;
  onFermer: () => void;
}


export function ComposeurModal({ utilisateur, ouvert, onFermer }: ComposeurModalProps) {
  const router = useRouter();

  // ----- Etats ------
  const [contenu, ajouterContenu] = useState(""); // texte du post
  const [publicationEnCours, setPublicationEnCours] = useState(false); // loading publication

  // ⚡(v2.3) — l'upload d'images (medias + spinner + input caché + upload +
  // retrait + reset) vit maintenant dans le hook partagé useUploadImages.
  // AVANT : ~60 lignes inline ici (useState medias, useState chargement,
  // useRef, gererSelectionImages, retirerMedia…). MAINTENANT : un appel.
  // Le composeur de citation (menu-repost.tsx) branche le même hook →
  // un bug d'upload corrigé = corrigé aux deux endroits.
  const {
    medias,
    chargementEnCours,
    inputRef: inputImages,
    gererSelectionImages,
    retirerMedia,
    reinitialiser,
  } = useUploadImages(MAX_IMAGES);

  // Gère l'ouverture/fermeture du modal: on reintialise quand c'est fermé
  // Quand on ferme : on reset le contenu et les médias (images) après un court délai
  // (pour éviter un flash visuel pendant la fermeture)
  function gererOuvertureChange(ouvert: boolean) {
    if (!ouvert) { //Si la fonction est appelée, action exécuté SEULEMENT quand la fenetre/modal n'est pas ouverte
      setTimeout(() => {
        ajouterContenu("");
        reinitialiser(); // ⚡(v2.3) — vidage via le hook (medias + input file)
      }, 200);
      onFermer();
    }
  }

  //------ Publication du post ---------
  async function publier() {
    if (!peutPublier) return;

    setPublicationEnCours(true);
    try {
      const reponse = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          contenu,
          // On envoie les médias avec leur ordre (0, 1, 2, 3)
          medias: medias.map((m, i) => ({
            url: m.url,
            ordre: i,
            largeur: m.largeur,
            hauteur: m.hauteur,
          })),
        }),
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        if (donnees.erreurs?.contenu) toast.error(donnees.erreurs.contenu);
        else toast.error(donnees.message ?? "Erreur lors de la publication");
        return;
      }

      // Succès ! On reset, on ferme, on rafraîchit
      toast.success("Publication réussie !");
      ajouterContenu("");
      reinitialiser(); // ⚡(v2.3) — vidage via le hook
      onFermer();
      // router.refresh() demande à Next.js de re-exécuter les Server Components
      // → la page re-fetch les posts depuis la BDD → le nouveau post apparaît
      router.refresh();
    } catch {
      toast.error("Impossible de contacter le serveur");
    } finally {
      setPublicationEnCours(false);
    }
  }


  // ----- Calculs pour l'affichage ----------
  const restant = MAX_CARACTERES - contenu.length;
  // Couleur du compteur : normal / ambre (proche de la limite) / rouge (dépassé)
  const couleurCompteur =
    restant < 0    ? "text-destructive"
    : restant < 50 ? "text-amber-500"
    :                "text-muted-foreground";


    // Peut publier si : (du texte OU des images) + pas en cours + pas dépassé la limite
  const aContenu = contenu.trim().length > 0;
  const aMedias = medias.length > 0;
  const peutPublier = (aContenu || aMedias) && contenu.length <= MAX_CARACTERES && !publicationEnCours;

  const couleurAvatar = utilisateur.couleur ?? "#0d9488";

  return (
    <Dialog open={ouvert} onOpenChange={gererOuvertureChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden gap-0">
        {/* ==== EN-TETE : titre + bouton fermer ==== */}
        {/* Le bouton X est ajouté automatiquement par le composant Dialog de shadcn */}
        <DialogHeader className="px-4 py-3 border-b border-b-border">
          <DialogTitle>Créer une publication</DialogTitle>
        </DialogHeader>

        {/* ===== CORPS : user info + textarea + previews ===== */}
        <div className="p-4 space-y-3">
          {/* User info : avatar + nom + @pseudo */}
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              {/* Si l'utilisateur a une photo de profil, on l'affiche */}
              {utilisateur.imageProfil && (
                <AvatarImage src={utilisateur.imageProfil} alt={utilisateur.pseudo} />
              )}
              {/* Fallback : initiales sur fond coloré */}
              <AvatarFallback style={{ backgroundColor: couleurAvatar }}
                className="text-white font-medium text-sm"
              >
                {utilisateur.initiales}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <p className="font-medium text-sm truncate">
                {utilisateur.prenoms} {utilisateur.nom}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                @{utilisateur.pseudo}
              </p>
            </div>
          </div>

            {/* Textarea : champ de saisie du texte du post */}
            <Textarea value={contenu} onChange={(e) => ajouterContenu(e.target.value)}
            placeholder="Wakhâl dara..."
            disabled={publicationEnCours}
            maxLength={MAX_CARACTERES + 50} // à MAX_CARR + 50 le champ NE SAISIRA PLUS. on autorise un dépassement pour le feedback visuel
            autoFocus // focus automatique à l'ouverture
            className="min-h-[120px] resize-none border-0 bg-transparent focus-visible:ring-0 text-base placeholder:text-muted-foreground/60 px-0"
            />

            {/* ⚡(v2.3) — Previews des images uploadées : composant partagé
                PreviewsMedias (grille 2 colonnes + bouton X par vignette).
                AVANT : le JSX de la grille vivait ici en direct. */}
            <PreviewsMedias medias={medias} onRetirer={retirerMedia} />

            {/* Indicateur de chargement pendant l'upload */}
            {chargementEnCours && (
            <div className="flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Charger des images...
            </div>
            )}
          </div>

          {/* ===== PIED : compteur + upload + bouton publier ===== */}
          <div className="px-4 py-3 border-t border-border flex items-center justify-between">
            {/* Gauche : compteur de carractères + bouton upload image */}
            <div className="flex items-center gap-2">
              <span className={`text-sm tabular-nums ${couleurCompteur}`}>
                {restant}
              </span>

              {/* Bouton upload d'images (déclenche l'input caché) */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => inputImages.current?.click()}
                disabled={chargementEnCours || publicationEnCours || medias.length >= MAX_IMAGES}
                className="rounded-full text-primary hover:text-primary hover:bg-primary/10"
                aria-label="Ajouter des images"
                title={`Ajouter des images (${medias.length}/${MAX_IMAGES})`}
              >
                {chargementEnCours ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <ImageIcon className="h-5 w-5" />
                )}
              </Button>
            </div>

            {/* Droite : bouton publier */}
            <Button onClick={publier} disabled={!peutPublier} className="rounded-full px-5">
              {publicationEnCours ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Publication...
                </>
              ) : (
                "Publier"
              )}
            </Button>
          </div>

          {/* ⚡(v2.3) — Input file caché : la ref vient maintenant du hook
              (inputRef). Il reste rendu ICI car un hook ne rend pas de JSX —
              il prête juste la ref au composant qui l'appelle. */}
          <input
            ref={inputImages}
            type="file"
            accept="image/jpeg,image/png,image/webp" // ⚡(v2.3) — mirroir des formats acceptés par l'API
            multiple
            className="hidden"
            onChange={gererSelectionImages}
          />

      </DialogContent>
    </Dialog>
  );
}
