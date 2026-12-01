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
// ============================================================================

"use client";

import React, { useState, useRef } from "react";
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
import { Loader2, ImageIcon, X } from "lucide-react";
import { toast } from "sonner";
import type { UtilisateurPublic } from "@/types";

// --- Constantes ---
const MAX_CARACTERES = 500; // max 500 caractères de texte
const MAX_IMAGES = 4; // max 4 images par post

// Type interne : un média temporaire (uploadé mais pas encore publié)
interface MediaTemporaire {
  url: string;
  largeur: number | null;
  hauteur: number | null;
}

interface ComposeurModalProps {
  utilisateur: UtilisateurPublic;
  ouvert: boolean;
  onFermer: () => void;
}


export function ComposeurModal({ utilisateur, ouvert, onFermer }: ComposeurModalProps) {
  const router = useRouter();

  // ----- Etats ------
  const [contenu, ajouterContenu] = useState(""); // texte du post
  const [medias, ajouterMedias] = useState<MediaTemporaire[]>([]); //images chargées (uploadées)
  const [publicationEnCours, setPublicationEnCours] = useState(false); // loading publication
  const [chargementEnCours, setChargementEnCours] = useState(false); // loading images

  // Référence vers l'input file caché (pour le déclencher via un bouton)
  const inputImages = useRef<HTMLInputElement>(null);

  // Gère l'ouverture/fermeture du modal: on reintialise quand c'est fermé
  // Quand on ferme : on reset le contenu et les médias (images) après un court délai
  // (pour éviter un flash visuel pendant la fermeture)
  function gererOuvertureChange(ouvert: boolean) {
    if (!ouvert) { //Si la fonction est appelée, action exécuté SEULEMENT quand la fenetre/modal n'est pas ouverte
      setTimeout(() => {
        ajouterContenu("");
        ajouterMedias([]);
      }, 200);
      onFermer();
    }
  }

  //---- Upload des images ------
  // Déclenché quand l'utilisateur sélectionne des fichiers
  async function gererSelectionImages(e: React.ChangeEvent<HTMLInputElement>) {
    const fichiers = Array.from(e.target.files ?? []); // fichiers; vu que le user peut saisir plusieurs images
    if (fichiers.length === 0) return;

    // Vérifier qu'on ne dépasse pas 4 images au total
    const restant = MAX_IMAGES - medias.length;
    if (restant <= 0) { // MAX_IMG - medias (user saisi) peut donner -1, -2, 0 etc; ce qui montre que les medias fournis est supérieur au limite autorisé
      toast.error(`Maximum ${MAX_IMAGES} images par post`);
      return;
    }

    // On ne prend que les premières images (si le user en a trop séléctionné)
    const aUploader = fichiers.slice(0, restant); // 0 start, restant end; (notant si end 3 ça prendra 2 elm à partir de 0 (start) et ainsi de suite). Et on utilise de valeurs négatives (dans slice (-2, 3) si on veut prendre de valeurs par la fin d'un tableau)
    if (fichiers.length > restant) {
      toast.warning(`Seules les ${restant} premières images ont été prises (max ${MAX_IMAGES})`);
    }

    setChargementEnCours(true);
    try {
      // Préparation du formData pour l'upload
      const formData = new FormData();
      aUploader.forEach((f) => formData.append("images", f));

      // Envoir vers l'API d'upload
      const reponse = await fetch("/api/upload/post-images", {
        method: "POST",
        body: formData, // pas de Content-Type : le navigateur le met automatiquement (multipart/form-data)
        credentials: "include",
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        toast.error(donnees.message ?? "Erreur lors de l'upload des images");
        return;
      }

      // Ajout des médias uploadées à la liste
      ajouterMedias((ancien) => [...ancien, ...donnees.donnees.medias]);
      toast.success(`${aUploader.length} image(s) ajoutée(s)`);
    } catch {
      toast.error("Impossible d'uploader les images");
    } finally {
      setChargementEnCours(false);
      // Reset l'input pour pouvoir re-sélectionner le même fichier
      if (inputImages.current) inputImages.current.value = "";
    }
  }

  // Retire un média de la liste (au clic sur X de preview)
  function retirerMedia(index: number) {
    ajouterMedias((ancien) => ancien.filter((_, i) => i !== index));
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
      ajouterMedias([]);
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
        <DialogHeader className="px-4 py-3 border-b border-border">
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

            {/* Previews des images uploadées (quand une image est sélectionnée par l'utilisateur) (grille 2 colonnes) */}
            {medias.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
                {medias.map((m, i) => (
                <div key={i} className="relative group">
                    <img
                      src={m.url}
                      alt={`Image ${i + 1}`}
                      className="w-full h-32 object-cover rounded-lg border border-border"
                    />
                    {/* Bouton X pour retirer l'image */}
                    <button
                    onClick={() => retirerMedia(i)}
                    className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                    aria-label={`Retirer l'image ${i + 1}`}
                    >
                    <X className="h-3.5 w-3.5" />
                    </button>
                </div>
                ))}
            </div>
            )}

            {/* Indicateur de chargement pendant l'upload */}
            {chargementEnCours && (
            <div className="flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Chargement des images...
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
                aria-label="Ajouter les images"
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

          {/* Input file caché (déclenché par le bouton 📷) */}
          <input
            ref={inputImages}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={gererSelectionImages}
          />

      </DialogContent>
    </Dialog>
  );
  


}