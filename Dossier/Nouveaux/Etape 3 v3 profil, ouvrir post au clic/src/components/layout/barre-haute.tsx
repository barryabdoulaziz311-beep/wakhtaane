// ============================================================================
//  COMPOSANT : BarreHaute — barre supérieure de l'app
// ----------------------------------------------------------------------------
//  Contenu :
//   [Gauche]  [≡ menu] [Logo Wakhtâane]
//   [Centre]  [🔍 recherche] — desktop only
//   [Droite]  [🌙 thème] [+] [Avatar ▾]
//
//  Changements vs version précédente :
//   - Le bouton [+] ouvre maintenant le modal de publication (au lieu de scroller)
//   - Le menu avatar propose "Changer ma photo" → upload vers /api/upload/photo-profil
//   - L'avatar affiche la photo de profil si elle existe (AvatarImage)
// ============================================================================

"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu, Search, Plus, LogOut, User as UserIcon, Settings, Camera, Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/layout/logo";
import { BoutonTheme } from "@/components/layout/bouton-theme";
import { ComposeurModal } from "@/components/posts/composeur-modal";
import type { UtilisateurPublic } from "@/types";
import { toast } from "sonner";

interface BarreHauteProps {
  utilisateur: UtilisateurPublic;
  // ⚠️ Plus de onOuvrirModal en prop !
  // Pourquoi : un Server Component ne peut pas passer une fonction à un Client Component.
  // Donc la BarreHaute gère elle-même le modal en interne (avec un état local).
}

export function BarreHaute({ utilisateur }: BarreHauteProps) {
  const router = useRouter();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [uploadEnCours, setUploadEnCours] = useState(false);
  // État local pour le modal de publication (géré en interne maintenant)
  const [modalOuvert, setModalOuvert] = useState(false);

  // Référence vers l'input file caché (pour l'upload de photo de profil)
  const inputPhotoProfil = useRef<HTMLInputElement>(null);

  // --- Déconnexion ---
  async function gererDeconnexion() {
    try {
      await fetch("/api/auth/deconnexion", { method: "POST", credentials: "include" });
      toast.success("Tu es déconnecté");
      router.push("/connexion");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la déconnexion");
    }
  }

  // --- Upload de la photo de profil ---
  // Déclenché quand l'utilisateur sélectionne un fichier depuis le menu
  async function gererUploadPhotoProfil(e: React.ChangeEvent<HTMLInputElement>) {
    const fichier = e.target.files?.[0];
    if (!fichier) return;

    setUploadEnCours(true);
    try {
      // Préparation du formData (1 seul fichier)
      const formData = new FormData();
      formData.append("image", fichier);

      // Envoi vers l'API d'upload de photo de profil
      const reponse = await fetch("/api/upload/photo-profil", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        toast.error(donnees.message ?? "Erreur lors de l'upload");
        return;
      }

      toast.success("Photo de profil mise à jour !");
      // router.refresh() : demande à Next.js de re-exécuter les Server Components
      // → la page re-fetch l'utilisateur depuis la BDD → l'avatar se met à jour
      router.refresh();
    } catch {
      toast.error("Impossible de contacter le serveur");
    } finally {
      setUploadEnCours(false);
      // Reset l'input pour pouvoir re-sélectionner le même fichier
      if (inputPhotoProfil.current) inputPhotoProfil.current.value = "";
    }
  }

  const couleurAvatar = utilisateur.couleur ?? "#0d9488";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="flex items-center gap-2 px-3 sm:px-4 h-14">
        {/* =================== GAUCHE : Menu + Logo =================== */}
        <Sheet open={menuOuvert} onOpenChange={setMenuOuvert}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Ouvrir le menu" className="shrink-0">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Logo taille="sm" avecTexte={false} />
                <span>
                  <span className="text-primary">Wakht</span>
                  <span className="text-amber-500">âane</span>
                </span>
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-6 space-y-1">
              <Button variant="ghost" className="w-full justify-start" onClick={() => setMenuOuvert(false)} asChild>
                <Link href="/"><UserIcon className="h-4 w-4 mr-2" />Fil d&apos;actualité</Link>
              </Button>
              {/* NOUVEAU : option Publier dans le menu (utile sur mobile) */}
              <Button variant="ghost" className="w-full justify-start" onClick={() => { setMenuOuvert(false); setModalOuvert(true); }}>
                <Plus className="h-4 w-4 mr-2" />Publier
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => { setMenuOuvert(false); toast.info("Paramètres — à venir"); }}>
                <Settings className="h-4 w-4 mr-2" />Paramètres
              </Button>
              <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive" onClick={() => { setMenuOuvert(false); gererDeconnexion(); }}>
                <LogOut className="h-4 w-4 mr-2" />Déconnexion
              </Button>
            </nav>
          </SheetContent>
        </Sheet>

        <Logo taille="sm" className="hidden xs:flex" />

        {/* =================== CENTRE : Recherche (desktop) =================== */}
        <div className="flex-1 max-w-md mx-auto hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              placeholder="Rechercher..."
              className="pl-9 bg-secondary/50 border-transparent focus-visible:border-border"
              onChange={(e) => { void e.target.value; }}
            />
          </div>
        </div>

        <div className="flex-1 md:hidden" />

        {/* =================== DROITE : Thème + Publier + Avatar =================== */}
        <div className="flex items-center gap-1">
          <BoutonTheme />

          {/* Bouton + : ouvre le modal de publication */}
          <Button
            size="icon"
            onClick={() => setModalOuvert(true)}
            aria-label="Créer une publication"
            className="rounded-full bg-primary hover:bg-primary/90"
          >
            <Plus className="h-5 w-5" />
          </Button>

          {/* Menu avatar avec options */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-1 rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2" aria-label="Menu utilisateur">
                <Avatar className="h-9 w-9 border-2 border-background">
                  {/* Si l'utilisateur a une photo de profil, on l'affiche */}
                  {utilisateur.imageProfil && (
                    <AvatarImage src={utilisateur.imageProfil} alt={utilisateur.pseudo} />
                  )}
                  {/* Fallback : initiales sur fond coloré */}
                  <AvatarFallback style={{ backgroundColor: couleurAvatar }} className="text-white font-medium">
                    {utilisateur.initiales}
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="flex flex-col gap-1">
                <span className="font-medium">{utilisateur.prenoms} {utilisateur.nom}</span>
                <span className="text-xs text-muted-foreground font-normal">@{utilisateur.pseudo}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => toast.info("Profil — à venir")}>
                <UserIcon className="h-4 w-4 mr-2" />Mon profil
              </DropdownMenuItem>
              {/* NOUVEAU : upload de photo de profil */}
              <DropdownMenuItem
                onClick={() => inputPhotoProfil.current?.click()}
                disabled={uploadEnCours}
              >
                {uploadEnCours ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Upload en cours...</>
                ) : (
                  <><Camera className="h-4 w-4 mr-2" />Changer ma photo</>
                )}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast.info("Paramètres — à venir")}>
                <Settings className="h-4 w-4 mr-2" />Paramètres
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={gererDeconnexion} className="text-destructive focus:text-destructive">
                <LogOut className="h-4 w-4 mr-2" />Déconnexion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Input file caché pour l'upload de photo de profil */}
      <input
        ref={inputPhotoProfil}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={gererUploadPhotoProfil}
      />

      {/* Modal de publication (géré en interne par la BarreHaute) */}
      <ComposeurModal
        utilisateur={utilisateur}
        ouvert={modalOuvert}
        onFermer={() => setModalOuvert(false)}
      />
    </header>
  );
}
