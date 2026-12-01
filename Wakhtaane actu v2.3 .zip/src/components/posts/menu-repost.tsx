// ============================================================================
//  COMPOSANT : ActionsRepost — le bouton repost ET son menu complet
// ----------------------------------------------------------------------------
//  ⚡(v2.0) — fichier ajouté (étape interactions)
//  ⚡(v2.3) — le composeur de citation gère AUSSI les images, comme le
//      composeur de publication : mêmes briques partagées (hook
//      useUploadImages + composant PreviewsMedias), donc mêmes limites
//      (4 images max) et même look. Réponse au « pourquoi ne pas réutiliser
//      le composeur de post ? » : c'est désormais le cas — par des briques
//      partagées plutôt qu'en dupliquant le code du modal.
// ----------------------------------------------------------------------------
//  Regroupe TOUTE l'interaction « repartager » d'un post :
//
//    [🔁 5]  ← clic → ouvre un petit menu :
//               ┌────────────────────────────┐
//               │ 🔁  Reposter               │  → POST/DELETE /repartager
//               │ 💬  Reposter avec un texte │  → nouveau Post avec citePostId
//               └────────────────────────────┘
//
//  Pourquoi un menu plutôt qu'un simple clic ? C'est le comportement de X :
//  un clic = ambigu (simple ou citation ?), un menu = les deux choix
//  visibles. Et si on a DÉJÀ reposté, le premier item devient « Annuler ».
//
//  Le repost SANS texte vit dans le hook useRepartagerPost (optimiste +
//  rollback, comme le like). Le repost AVEC texte (citation) crée un
//  NOUVEAU post via POST /api/posts avec citePostId — c'est le Dialog ici,
//  désormais AVEC images : { contenu, medias, citePostId }.
// ============================================================================

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Repeat2, Quote, Loader2, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
import { useRepartagerPost } from "@/hooks/use-repartager-post";
// ⚡(v2.3) — briques d'upload partagées avec ComposeurModal
import { useUploadImages } from "@/hooks/use-upload-images";
import { ApercuMedias } from "@/components/posts/apercu-medias";

const MAX_CARACTERES = 500;
const MAX_IMAGES = 4; // ⚡(v2.3) — même plafond que le composeur de publication

interface ActionsRepostProps {
  post: PostAvecAuteur;
  // L'utilisateur connecté (prop depuis le serveur) — null si visiteur
  utilisateur: UtilisateurPublic | null;
  // variante "feed" : petit bouton (cartes du fil) ; "detail" : grand
  // bouton (page /post/[id]) — mêmes tailles que les autres actions
  variante?: "feed" | "detail";
}


export function ActionsRepost({post, utilisateur, variante = "feed"}: ActionsRepostProps) {
  const router = useRouter();

  //----- Etats du repost SANS texte (optimiste, cf. le hook) -------
  const { // On récupère les données
    repartage, nbRepartages, enCours: repostEnCours, basculer: basculerRepost,
  } = useRepartagerPost ({
    postId: post.id,
    initialRepartage: post.repartageParMoi ?? false,
    initialNbRepartages: post.nbRepartages ?? 0,
  });

  //------- Etat du composeur de citation (repost AVEC texte) ------
  const [citationOuverte, setCitationOuverte] = useState(false);
  const [texteCitation, setTexteCitation] = useState("");
  const [envoiCitation, setEnvoiCitation] = useState(false);

  // ⚡(v2.3) — Upload d'images : le MÊME hook que le ComposeurModal.
  // Une citation peut donc joindre 0 à 4 images à son propre texte —
  // exactement comme un post normal (le post cité, lui, reste affiché
  // en aperçu tel quel, avec SES propres images).
  const { medias, chargementEnCours, inputRef: inputImages,
         gererSelectionImages, retirerMedia, reinitialiser,
        } = useUploadImages(MAX_IMAGES);

  // ⚡(v2.3) — on peut publier avec du texte OU avec au moins une image
  // (même règle que le composeur de publication et que POST /api/posts,
  // qui exige « du texte ou une image »). Avant : texte obligatoire.
  const aTexte = texteCitation.trim().length > 0;
  const aImages = medias.length > 0;
  const peutPublierCitation =
    (aTexte || aImages) &&
    texteCitation.length <= MAX_CARACTERES &&
    !envoiCitation;

  /**
   * Publie la citation : POST /api/posts avec { contenu, medias, citePostId }.
   * ⚡(v2.3) — le corps contient désormais les medias (URLs uploadées via
   * /api/upload/post-images + leur ordre d'affichage).
   * Le serveur crée un NOUVEAU post (l'auteur = moi) dont citePostId
   * pointe vers le post d'origine → il apparaîtra en tête du fil.
   */
  async function publierCitation() {
    if (!peutPublierCitation) return;

    setEnvoiCitation(true);
    try {
      const reponse = await fetch("/api/posts", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        credentials: "include", // pour envoyer le cookie JWT (authentification)
        body: JSON.stringify({
          contenu: texteCitation,
          citePostId: post.id, // le post d'origine est cité. le lien vers le post cité.
          // ⚡(v2.3) — les images de MA citation (pas celles du post cité !)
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
        toast.error(donnees.erreurs?.contenu ?? donnees.message ?? "Erreur lors de la publication");
        return;
      }

      toast.success("Citation publiée !");
      setCitationOuverte(false);
      setTexteCitation("");
      reinitialiser(); // ⚡(v2.3) — vide les images pour la prochaine citation
      // router.refresh() → rafraîchit le fil pour afficher la nouvelle citation (le nouveau post)
      // router.refresh() → les Server Components rechargent le fil depuis
      // la BDD → la nouvelle citation apparaît (même mécanisme que le
      // ComposeurModal de publication).
      router.refresh();
    } catch {
      toast.error("Impossible de contacter le serveur. Réessaie plus tard.");
    } finally {
      setEnvoiCitation(false);
    }
  }

  // Styles selon la variante (feed = petit bouton, detail = grand bouton) (même classes que les autres boutons d'action)
  const tailleIcone = variante === "feed" ? "h-4 w-4" : "h-5 w-5";
  const tailleBouton = variante === "feed" ? "h-8 w-8" : "h-9 w-9";
  const ecartCompteur = variante === "feed" ? "gap-1.5" : "gap-2";

  return (
    <>
      {/*========== Le bouton de repost + son menu ========== */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className={`group flex items-center ${ecartCompteur} cursor-pointer`}>
            <button
              // stopPropagation : on est DANS la carte, qui est cliquable
              // vers /post/[id] — sans ça, ouvrir le menu ouvrirait le post !
              onClick={(e) => e.stopPropagation()}
              disabled={repostEnCours}
              className={`${tailleBouton} flex items-center justify-center rounded-full transition-colors group-hover:bg-green-500/10 group-hover:text-green-500 cursor-pointer disabled:opacity-50`}
              aria-label={repartage ? "Annuler le repost" : "Reposter ce post"}
              title={repartage ? "Annuler le repost" : "Reposter ce post"}
            >
              {/* fill-green-500 : l'icône pleine + verte quand DEJA reposté */}
              <Repeat2 className={`${tailleIcone} transition-colors group-hover:text-green-500 ${
                repartage ? "fill-green-500 text-green-500" : ""
              }`} />
            </button>

            <span className={`text-xs tabular-nums transition-colors group-hover:text-green-500 ${repartage ? "text-green-500" : ""}`}>
              {nbRepartages}
            </span>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
          {utilisateur ? (
            <>
              {/* Repost simple / annulation (selon l'état actuel) */}
              <DropdownMenuItem className="gap-2 cursor-pointer" disabled={repostEnCours} onSelect={() => basculerRepost()}>
                <Repeat2 className={`h-4 w-4 ${repartage ? "fill-green-500 text-green-500" : ""}`} />
                {repartage ? "Annuler le repost" : "Reposter ce post"}
              </DropdownMenuItem>

              {/* Citation = repost avec texte */}
              <DropdownMenuItem className="gap-2 cursor-pointer" onSelect={() => setCitationOuverte(true)}>
                <Quote className="h-4 w-4" />
                Reposter avec texte
              </DropdownMenuItem>
            </>
          ) : (
            // Visiteur (page publique) : pas de menu, juste l'invitation
            <DropdownMenuItem className="gap-2 cursor-pointer" onSelect={() => toast.info("Connecte-toi pour rapartager")}>
              Connecte-toi pour rapartager
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* ECRITURE D'UNE PUBLICATION (REPOST) AVEC DU TEXTE + IMAGES / CITATION */}
      {/* ========= Le composeur de CITATION (repost AVEC texte + Images (v2.3 pour les images)) =========*/}
      <Dialog open={citationOuverte} onOpenChange={setCitationOuverte}>
        <DialogContent
          // 🛠 FIX IMPORTANT — les PORTAILS (Dialog, DropdownMenu…) rendent
          // leur contenu dans document.body, mais les événements React
          // REMONTENT quand même l'arbre React ! Ce Dialog vit DANS la carte
          // (<article onClick={allerPost}>) : sans stopPropagation, cliquer
          // « Repartager » publiait la citation... ET naviguait vers la page
          // du post (le clic bulle jusqu'au onClick de la carte) !
          onClick={(e) => e.stopPropagation()}
          className="max-w-lg p-0 overflow-hidden gap-0"
        >
          <DialogHeader className="px-4 py-3 border-b border-border">
            <DialogTitle>Repartager avec texte</DialogTitle>
          </DialogHeader>

          {/* UNE PETITE APERCU DU POST CITÉ */}
          <div className="p-4 space-y-3">
            {/* Aperçu du post cité — "carte dans la carte" compacte */}
            <div className="rounded-xl border border-border p-3 bg-secondary/30">
            <div className="flex items-center gap-2 text-sm">
                <Avatar className="h-6 w-6">
                  {post.auteur.imageProfil && (
                    <AvatarImage src={post.auteur.imageProfil} alt={post.auteur.pseudo} />
                  )}
                  <AvatarFallback
                    style={{ backgroundColor: post.auteur.couleur ?? "#0d9488" }}
                    className="text-[10px] text-white font-medium"
                  >
                    {post.auteur.initiales}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium truncate">
                  {[post.auteur.prenoms, post.auteur.nom].filter(Boolean).join(" ") || post.auteur.pseudo}
                </span>
                <span className="text-muted-foreground truncate">@{post.auteur.pseudo}</span>
              </div>
              {/* Troncature du texte cité : l'aperçu reste compact (le post
                  complet reste visible en cliquant dessus dans le fil) */}
              <p className="mt-1.5 text-sm text-muted-foreground whitespace-pre-wrap wrap-break-words line-clamp-4">
                {post.contenu}
              </p>
            </div>

            {/* ZONE DE SAISIE DU POST */}
            {/* Zone de saisie de MON texte de citation */}
            <Textarea
              value={texteCitation}
              onChange={(e) => setTexteCitation(e.target.value)}
              placeholder="Ajoute ton commentaire à ce repartage..."
              disabled={envoiCitation}
              maxLength={MAX_CARACTERES + 50}
              autoFocus
              className="min-h-[90px] resize-none border-0 bg-transparent focus-visible:ring-0 px-0 text-[15px] placeholder:text-muted-foreground/60"
            />

            {/* ⚡(v2.3) — Aperçus des images DE MA citation (composant
                partagé avec le ComposeurModal : grille 2 col. + X) */}
            <ApercuMedias medias={medias} onRetirer={retirerMedia} />

            {/* ⚡(v2.3) — Spinner pendant l'upload des images */}
            {chargementEnCours && (
              <div className="flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Chargement des images...
              </div>
            )}
          </div>

          {/* Pied : compteur + upload + publier — même agencement que le
              ComposeurModal, pour que les deux fenêtres se ressemblent */}
          <div className="px-4 py-3 border-t border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`text-sm tabular-nums ${MAX_CARACTERES - texteCitation.length < 50 ? "text-amber-500" : "text-muted-foreground"}`}>
                {MAX_CARACTERES - texteCitation.length}
              </span>
              {/* ⚡(v2.3) — Bouton 📷 : ouvre le sélecteur de fichiers.
                  Désactivé pendant upload/publication ou au plafond de 4. */}
              <Button variant="ghost" size="icon" onClick={() => inputImages.current?.click()}
                disabled={chargementEnCours || envoiCitation || medias.length >= MAX_IMAGES}
                className="rounded-full text-primary hover:text-primary hover:bg-primary/10"
                aria-label="Ajouter des images à la citation"
                title={`Ajouter des images (${medias.length}/${MAX_IMAGES})`}
              >
                {chargementEnCours ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <ImageIcon className="h-5 w-5" />
                )}
              </Button>
            </div>

            <Button
              onClick={publierCitation}
              disabled={!peutPublierCitation}
              className="rounded-full px-5"
            >
              {envoiCitation ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Publication...
                </>
              ) : (
                "Repartager"
              )}
            </Button>
          </div>

          {/* ⚡(v2.3) — Input file caché (ouvert par le bouton 📷 du pied).
              La ref est fournie par le hook — comme dans ComposeurModal. */}
          <input ref={inputImages} type="file" accept="image/jpeg,image/png,image/webp"
            multiple className="hidden"
            onChange={gererSelectionImages}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}