// ============================================================================
//  COMPOSANT : ModalEditionPost — la fenêtre « Modifier la publication »
// ----------------------------------------------------------------------------
//  ⚡(v2.4) — fichier AJOUTÉ.
//
//  Squelette volontairement IDENTIQUE à FenetrePost (le composeur de
//  publication) : en-tête + avatar + textarea + aperçus + pied compteur /
//  images / bouton. Seules différences :
//   - le textarea est PRÉ-REMPLI avec le contenu actuel du post
//   - les images ACTUELLES du post s'affichent (et peuvent être retirées)
//   - le bouton appelle PATCH /api/posts/[id] (et non POST /api/posts)
//
//  LES IMAGES, COMMENT ÇA MARCHE :
//   - mediasExistantes : les images DÉJÀ rattachées au post (on peut en
//     retirer). Chacune est identifiée par son URL.
//   - useUploadImages  : le hook partagé (même cerveau que FenetrePost et le
//     composeur de citation) pour AJOUTER de nouvelles images.
//   - À l'enregistrement, on envoie la liste COMPLETE au serveur :
//       PATCH /api/posts/[id] avec medias = [ ...conservées, ...nouvelles ]
//     Le serveur remplace toutes les lignes Media par cette liste.
// ============================================================================

"use client";

import { useState } from "react";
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
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
import { useUploadImages } from "@/hooks/use-upload-images";

// --- Constantes (alignées sur la création : mêmes règles partout) ---
const MAX_CARACTERES = 500;
const MAX_IMAGES = 4;

interface ModalEditionPostProps {
  post: PostAvecAuteur; // le post à modifier (contenu + images actuelles)
  utilisateur: UtilisateurPublic; // l'auteur (le menu ne l'ouvre que pour lui)
  ouvert: boolean;
  onFermer: () => void;
}

export function ModalEditionPost({ post, utilisateur, ouvert, onFermer }: ModalEditionPostProps) {
  const router = useRouter();

  // ----- États -----
  // Le texte, PRÉ-REMPLI avec le contenu actuel (c'est toute la différence
  // avec le composeur de création, où l'état démarre vide)
  const [contenu, setContenu] = useState(post.contenu);
  const [enregistrementEnCours, setEnregistrementEnCours] = useState(false);

  // Les images ACTUELLES du post (celles qu'on décide de garder).
  // On n'a besoin que de url/largeur/hauteur — l'id de la ligne Media sera
  // de toute façon recréé côté serveur (remplacement complet).
  const [mediasExistantes, setMediasExistantes] = useState(
    post.medias.map((m) => ({ url: m.url, largeur: m.largeur, hauteur: m.hauteur }))
  );

  // Les NOUVELLES images : le hook partagé (upload immédiat vers
  // /api/upload/post-images + aperçus + retrait) — exactement le même
  // cerveau que FenetrePost et le composeur de citation.
  const {
    medias: nouvellesMedias,
    chargementEnCours,
    inputRef: inputImages,
    gererSelectionImages,
    retirerMedia: retirerNouvelleMedia,
    reinitialiser,
  } = useUploadImages(MAX_IMAGES);

  // Total des images prévues (existantes conservées + nouvelles)
  const nbImages = mediasExistantes.length + nouvellesMedias.length;

  // À la fermeture : on réinitialise proprement (petit délai pour éviter
  // un flash visuel pendant l'animation de fermeture du Dialog)
  function gererOuvertureChange(ouvert: boolean) {
    if (!ouvert) {
      setTimeout(() => {
        setContenu(post.contenu);
        setMediasExistantes(
          post.medias.map((m) => ({ url: m.url, largeur: m.largeur, hauteur: m.hauteur }))
        );
        reinitialiser();
      }, 200);
      onFermer();
    }
  }

  // ----- Enregistrement : PATCH /api/posts/[id] -----
  async function enregistrer() {
    if (!peutEnregistrer) return;

    setEnregistrementEnCours(true);
    try {
      // La liste COMPLETE des images du post modifié : celles qu'on garde
      // + les nouvelles. L'ordre (0, 1, 2…) suit l'ordre d'affichage.
      const mediasFinaux = [...mediasExistantes, ...nouvellesMedias].map((m, i) => ({
        url: m.url,
        ordre: i,
        largeur: m.largeur ?? null,
        hauteur: m.hauteur ?? null,
      }));

      const reponse = await fetch(`/api/posts/${post.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ contenu, medias: mediasFinaux }),
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        if (donnees.erreurs?.contenu) toast.error(donnees.erreurs.contenu);
        else toast.error(donnees.message ?? "Erreur lors de la modification");
        return;
      }

      // Succès ! On ferme et on rafraîchit l'affichage
      toast.success("Publication modifiée");
      onFermer();
      // router.refresh() → les Server Components relisent la BDD → la
      // carte affiche le texte et les images à jour
      router.refresh();
    } catch {
      toast.error("Impossible de contacter le serveur");
    } finally {
      setEnregistrementEnCours(false);
    }
  }

  // ----- Calculs d'affichage -----
  const restant = MAX_CARACTERES - contenu.length;
  const couleurCompteur =
    restant < 0    ? "text-destructive"
    : restant < 50 ? "text-amber-500"
    :                "text-muted-foreground";

  // Peut enregistrer si : (du texte OU des images) + pas en cours + pas dépassé
  const aContenu = contenu.trim().length > 0;
  const aImages = nbImages > 0;
  const peutEnregistrer =
    (aContenu || aImages) && contenu.length <= MAX_CARACTERES && !enregistrementEnCours;

  const couleurAvatar = utilisateur.couleur ?? "#0d9488";

  // Retirer une image EXISTANTE (les nouvelles passent par retirerNouvelleMedia)
  function retirerExistante(index: number) {
    setMediasExistantes((anciennes) => anciennes.filter((_, i) => i !== index));
  }

  return (
    <Dialog open={ouvert} onOpenChange={gererOuvertureChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden gap-0">
        {/* ==== EN-TÊTE ==== */}
        <DialogHeader className="px-4 py-3 border-b border-border">
          <DialogTitle>Modifier la publication</DialogTitle>
        </DialogHeader>

        {/* ===== CORPS : user + textarea + aperçus ===== */}
        <div className="p-4 space-y-3">
          {/* User info : avatar + nom + @pseudo (comme le composeur) */}
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              {utilisateur.imageProfil && (
                <AvatarImage src={utilisateur.imageProfil} alt={utilisateur.pseudo} />
              )}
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

          {/* Textarea PRÉ-REMPLI du contenu actuel */}
          <Textarea
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            placeholder="Wakhâl dara..."
            disabled={enregistrementEnCours}
            maxLength={MAX_CARACTERES + 50} // dépassement autorisé pour le feedback visuel
            autoFocus
            className="min-h-[120px] resize-none border-0 bg-transparent focus-visible:ring-0 text-base placeholder:text-muted-foreground/60 px-0"
          />

          {/* --- Aperçus : images EXISTANTES conservées --- */}
          {mediasExistantes.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {mediasExistantes.map((m, i) => (
                <div key={m.url} className="relative">
                  <img
                    src={m.url}
                    alt={`Image actuelle ${i + 1}`}
                    className="w-full h-32 object-cover rounded-lg border border-border"
                  />
                  <button
                    onClick={() => retirerExistante(i)}
                    className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                    aria-label={`Retirer l'image actuelle ${i + 1}`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* --- Aperçus : NOUVELLES images (celles du hook) --- */}
          {nouvellesMedias.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {nouvellesMedias.map((m, i) => (
                <div key={m.url} className="relative">
                  <img
                    src={m.url}
                    alt={`Nouvelle image ${i + 1}`}
                    className="w-full h-32 object-cover rounded-lg border border-border"
                  />
                  <button
                    onClick={() => retirerNouvelleMedia(i)}
                    className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                    aria-label={`Retirer la nouvelle image ${i + 1}`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {chargementEnCours && (
            <div className="flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Chargement des images...
            </div>
          )}
        </div>

        {/* ===== PIED : compteur + upload + bouton enregistrer ===== */}
        <div className="px-4 py-3 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`text-sm tabular-nums ${couleurCompteur}`}>{restant}</span>

            {/* Bouton d'ajout d'images (ouvre l'input caché) */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => inputImages.current?.click()}
              disabled={chargementEnCours || enregistrementEnCours || nbImages >= MAX_IMAGES}
              className="rounded-full text-primary hover:text-primary hover:bg-primary/10"
              aria-label="Ajouter des images"
              title={`Ajouter des images (${nbImages}/${MAX_IMAGES})`}
            >
              {chargementEnCours ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ImageIcon className="h-5 w-5" />
              )}
            </Button>
          </div>

          <Button onClick={enregistrer} disabled={!peutEnregistrer} className="rounded-full px-5">
            {enregistrementEnCours ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Enregistrement...
              </>
            ) : (
              "Enregistrer"
            )}
          </Button>
        </div>

        {/* Input file caché (la ref vient du hook partagé) */}
        <input
          ref={inputImages}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={gererSelectionImages}
        />
      </DialogContent>
    </Dialog>
  );
}
