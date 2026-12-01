// ============================================================================
//  COMPOSANT : ModalEditionProfil — la fenêtre « Modifier le profil »
// ----------------------------------------------------------------------------
//  ⚡(v2.4) — fichier AJOUTÉ.
//
//  Permet à l'utilisateur connecté de modifier :
//   - sa photo de profil  → POST /api/upload/photo-profil (upload immédiat,
//                           la route met la BDD à jour toute seule)
//   - ses prénoms / nom   ┐
//   - sa bio              ┘→ PATCH /api/utilisateurs/moi (à l'Enregistrer)
//
//  Le pseudo et l'email ne sont PAS modifiables (voir les commentaires de
//  la route /api/utilisateurs/moi) : ils s'affichent en lecture seule.
//
//  UX : la photo s'upload DÈS LE CHOIX du fichier (comme les images de post
//  dans le composeur) — l'aperçu se met à jour immédiatement ; le texte,
//  lui, ne part qu'au clic sur « Enregistrer ». C'est le même rythme que
//  FenetrePost : médias immédiats, texte au bout.
// ============================================================================

"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, Camera } from "lucide-react";
import { toast } from "sonner";
import type { UtilisateurPublic } from "@/types";

// Bornes identiques à la validation serveur (PATCH /api/utilisateurs/moi)
const MAX_PRENOMS = 50;
const MAX_NOM = 50;
const MAX_BIO = 200;

interface ModalEditionProfilProps {
  utilisateur: UtilisateurPublic; // l'utilisateur connecté (son propre profil)
  ouvert: boolean;
  onFermer: () => void;
}

export function ModalEditionProfil({ utilisateur, ouvert, onFermer }: ModalEditionProfilProps) {
  const router = useRouter();

  // ----- États du formulaire texte -----
  const [prenoms, setPrenoms] = useState(utilisateur.prenoms);
  const [nom, setNom] = useState(utilisateur.nom ?? "");
  const [bio, setBio] = useState(utilisateur.bio ?? "");
  const [enregistrementEnCours, setEnregistrementEnCours] = useState(false);

  // ----- États de la photo -----
  // Aperçu local : l'URL de la photo actuelle, remplacée par celle du
  // serveur dès que l'upload réussit
  const [apercuPhoto, setApercuPhoto] = useState(utilisateur.imageProfil);
  const [uploadEnCours, setUploadEnCours] = useState(false);
  const inputPhoto = useRef<HTMLInputElement>(null);

  const couleurAvatar = utilisateur.couleur ?? "#0d9488";

  // À la fermeture : on réinitialise les champs avec les valeurs actuelles
  // (petit délai pour éviter le flash visuel pendant l'animation du Dialog)
  function gererOuvertureChange(ouvert: boolean) {
    if (!ouvert) {
      setTimeout(() => {
        setPrenoms(utilisateur.prenoms);
        setNom(utilisateur.nom ?? "");
        setBio(utilisateur.bio ?? "");
        setApercuPhoto(utilisateur.imageProfil);
      }, 200);
      onFermer();
    }
  }

  // ----- Upload de la photo (immédiat, comme les images de post) -----
  async function gererSelectionPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const fichier = e.target.files?.[0];
    if (!fichier) return;

    // Validation légère côté client (le serveur revalide tout — jamais confiance au client)
    if (!["image/jpeg", "image/png", "image/webp"].includes(fichier.type)) {
      toast.error("Formats acceptés : JPEG, PNG, WebP");
      return;
    }
    if (fichier.size > 5 * 1024 * 1024) {
      toast.error("Image trop grande (max 5 Mo)");
      return;
    }

    setUploadEnCours(true);
    try {
      const formData = new FormData();
      formData.append("image", fichier);

      const reponse = await fetch("/api/upload/photo-profil", {
        method: "POST",
        body: formData, // pas de Content-Type : le navigateur le met (multipart)
        credentials: "include",
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        throw new Error(donnees.message ?? "Erreur lors de l'upload");
      }

      // L'aperçu passe à la nouvelle photo (la BDD est déjà à jour)
      setApercuPhoto(donnees.donnees.url);
      toast.success("Photo de profil mise à jour");
      // On rafraîchit tout de suite pour que l'avatar change partout
      router.refresh();
    } catch (erreur) {
      toast.error(erreur instanceof Error ? erreur.message : "Erreur lors de l'upload");
    } finally {
      setUploadEnCours(false);
      if (inputPhoto.current) inputPhoto.current.value = ""; // permettre de re-choisir le même fichier
    }
  }

  // ----- Enregistrement du texte : PATCH /api/utilisateurs/moi -----
  async function enregistrer() {
    if (!peutEnregistrer) return;

    setEnregistrementEnCours(true);
    try {
      const reponse = await fetch("/api/utilisateurs/moi", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          prenoms: prenoms.trim(),
          // nom/bio vides → null côté serveur (champs optionnels en BDD)
          nom: nom.trim() || null,
          bio: bio.trim() || null,
        }),
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        if (donnees.erreurs?.prenoms) toast.error(donnees.erreurs.prenoms);
        else if (donnees.erreurs?.bio) toast.error(donnees.erreurs.bio);
        else toast.error(donnees.message ?? "Erreur lors de la modification");
        return;
      }

      toast.success("Profil mis à jour");
      onFermer();
      // Le bandeau (nom, bio) relit la BDD → affichage à jour partout
      router.refresh();
    } catch {
      toast.error("Impossible de contacter le serveur");
    } finally {
      setEnregistrementEnCours(false);
    }
  }

  // ----- Validation côté client (le serveur revalide — toujours) -----
  const prenomsValide = prenoms.trim().length > 0 && prenoms.length <= MAX_PRENOMS;
  const nomValide = nom.length <= MAX_NOM;
  const bioValide = bio.length <= MAX_BIO;
  const peutEnregistrer =
    prenomsValide && nomValide && bioValide && !enregistrementEnCours && !uploadEnCours;

  const restantBio = MAX_BIO - bio.length;

  return (
    <Dialog open={ouvert} onOpenChange={gererOuvertureChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden gap-0">
        {/* ==== EN-TÊTE ==== */}
        <DialogHeader className="px-4 py-3 border-b border-border">
          <DialogTitle>Modifier le profil</DialogTitle>
        </DialogHeader>

        <div className="p-4 space-y-4">
          {/* ===== PHOTO DE PROFIL (upload immédiat) ===== */}
          <div className="flex flex-col items-center gap-2">
            {/* relative : le repère pour positionner le petit bouton caméra */}
            <div className="relative">
              <Avatar className="h-20 w-20">
                {apercuPhoto && (
                  <AvatarImage src={apercuPhoto} alt={utilisateur.pseudo} />
                )}
                <AvatarFallback
                  style={{ backgroundColor: couleurAvatar }}
                  className="text-white font-bold text-xl"
                >
                  {utilisateur.initiales}
                </AvatarFallback>
              </Avatar>

              {/* Petit bouton caméra EN BAS À DROITE de l'avatar (absolute
                  par rapport au div.relative) — même pattern que le X des
                  aperçus d'images du composeur */}
              <button
                onClick={() => inputPhoto.current?.click()}
                disabled={uploadEnCours}
                aria-label="Changer la photo de profil"
                className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors border-2 border-background"
              >
                {uploadEnCours ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Camera className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="text-xs text-muted-foreground">JPEG, PNG ou WebP — 5 Mo max</p>

            {/* Input file caché (déclenché par le bouton caméra) */}
            <input
              ref={inputPhoto}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={gererSelectionPhoto}
            />
          </div>

          {/* ===== IDENTIFIANTS (lecture seule — voir la route /moi) ===== */}
          <div className="space-y-1">
            <Label className="text-muted-foreground">Pseudo</Label>
            <Input value={`@${utilisateur.pseudo}`} readOnly disabled className="bg-secondary/50" />
          </div>

          {/* ===== CHAMPS MODIFIABLES ===== */}
          <div className="space-y-1">
            <Label htmlFor="prenoms">Prénom(s) *</Label>
            <Input
              id="prenoms"
              value={prenoms}
              onChange={(e) => setPrenoms(e.target.value)}
              maxLength={MAX_PRENOMS}
              disabled={enregistrementEnCours}
              placeholder="Ex: Awa"
            />
            {!prenomsValide && (
              <p className="text-xs text-destructive">Le prénom est obligatoire (max {MAX_PRENOMS} caractères)</p>
            )}
          </div>

          <div className="space-y-1">
            <Label htmlFor="nom">Nom</Label>
            <Input
              id="nom"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              maxLength={MAX_NOM}
              disabled={enregistrementEnCours}
              placeholder="Optionnel"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <Label htmlFor="bio">Bio</Label>
              {/* Compteur de caractères (couleur ambre près de la limite,
                  rouge au-delà — même logique que le composeur) */}
              <span
                className={`text-xs tabular-nums ${
                  restantBio < 0 ? "text-destructive" : restantBio < 30 ? "text-amber-500" : "text-muted-foreground"
                }`}
              >
                {restantBio}
              </span>
            </div>
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={MAX_BIO + 20} // léger dépassement autorisé pour le feedback
              disabled={enregistrementEnCours}
              placeholder="Quelques mots sur toi…"
              className="min-h-[80px] resize-none"
            />
          </div>
        </div>

        {/* ===== PIED : bouton enregistrer ===== */}
        <div className="px-4 py-3 border-t border-border flex justify-end">
          <Button onClick={enregistrer} disabled={!peutEnregistrer} className="rounded-full px-6">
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
      </DialogContent>
    </Dialog>
  );
}
