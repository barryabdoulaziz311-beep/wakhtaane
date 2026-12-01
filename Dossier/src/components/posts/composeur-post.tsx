// ============================================================================
//  COMPOSANT : ComposeurPost
// ----------------------------------------------------------------------------
//  Zone de saisie pour créer un nouveau post.
//  Pour le MVP : textarea + bouton publier (texte uniquement).
//  Plus tard : upload d'images, preview, etc.
//
//  Comportement :
//   - L'utilisateur tape son message (max 500 caractères)
//   - Un compteur affiche le nombre de caractères restants
//   - Au clic sur « Publier » : POST /api/posts
//   - En cas de succès : on appelle onPostCree(post) pour l'ajouter en tête du feed
//   - Le textarea est vidé
//
//  Props :
//   - onPostCree : callback appelé avec le nouveau post quand il est créé
//   - utilisateur : l'utilisateur connecté (pour l'avatar)
// ============================================================================

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Loader2, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

// Constante : longueur max d'un post (cohérente avec la validation API)
const MAX_CARACTERES = 500;

interface ComposeurPostProps {
  utilisateur: UtilisateurPublic;
  onPostCree: (post: PostAvecAuteur) => void;
}

export function ComposeurPost({ utilisateur, onPostCree }: ComposeurPostProps) {
  const [contenu, setContenu] = useState("");
  const [enCours, setEnCours] = useState(false);

  // Le bouton est désactivé si : vide, ou en cours d'envoi
  const peutPublier = contenu.trim().length > 0 && contenu.length <= MAX_CARACTERES && !enCours;

  async function gererPublication() {
    if (!peutPublier) return;
    setEnCours(true);

    try {
      const reponse = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ contenu }),
      });

      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        if (donnees.erreurs?.contenu) {
          toast.error(donnees.erreurs.contenu);
        } else {
          toast.error(donnees.message ?? "Erreur lors de la publication");
        }
        return;
      }

      // Succès : on remonte le post au parent et on vide le formulaire
      onPostCree(donnees.donnees.post);
      setContenu("");
      toast.success("Publication réussie !");
    } catch {
      toast.error("Impossible de contacter le serveur");
    } finally {
      setEnCours(false);
    }
  }

  // Nombre de caractères restants
  const restant = MAX_CARACTERES - contenu.length;
  // On colore en ambre si proche de la limite, en rouge si dépassé
  const couleurCompteur =
    restant < 0 ? "text-destructive" : restant < 50 ? "text-amber-500" : "text-muted-foreground";

  return (
    <div className="border-b border-border p-4 bg-card">
      <div className="flex gap-3">
        {/* Avatar de l'utilisateur connecté */}
        <Avatar className="h-11 w-11 shrink-0">
          <AvatarFallback
            style={{ backgroundColor: utilisateur.couleur }}
            className="text-white font-medium"
          >
            {utilisateur.initiales}
          </AvatarFallback>
        </Avatar>

        {/* Zone de saisie */}
        <div className="flex-1 min-w-0 space-y-3">
          <Textarea
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            placeholder="Quoi de neuf ?"
            disabled={enCours}
            maxLength={MAX_CARACTERES + 50} // on autorise un petit dépassement pour le feedback visuel
            className="min-h-[100px] resize-none border-0 bg-transparent focus-visible:ring-0 text-lg placeholder:text-muted-foreground/60 px-0"
          />

          {/* Ligne d'actions : icône image (désactivée pour le MVP) + compteur + bouton */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/50">
            <div className="flex items-center gap-1">
              {/* Bouton image (grisé pour le MVP — sera actif quand on aura l'upload) */}
              <Button
                variant="ghost"
                size="icon"
                disabled
                className="h-9 w-9 rounded-full text-primary opacity-50 cursor-not-allowed"
                title="Upload d'images — à venir dans une prochaine étape"
                aria-label="Ajouter une image (à venir)"
              >
                <ImageIcon className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex items-center gap-3">
              {/* Compteur de caractères restants */}
              <span className={`text-sm tabular-nums ${couleurCompteur}`}>
                {restant}
              </span>

              <Button
                onClick={gererPublication}
                disabled={!peutPublier}
                className="rounded-full px-5"
              >
                {enCours ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Publication...
                  </>
                ) : (
                  "Publier"
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
