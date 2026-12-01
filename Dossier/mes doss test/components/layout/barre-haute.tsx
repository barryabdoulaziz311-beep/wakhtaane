// ============================================================================
//  COMPOSANT : BarreHaute
// ----------------------------------------------------------------------------
//  Barre supérieure de l'application (visible sur la page feed).
//
//  Contenu :
//   [Gauche]  [≡ menu] [Logo + nom Wakhtâane]
//   [Centre]  [🔍 recherche] — visible seulement sur desktop
//   [Droite]  [🌙 toggle thème] [+] [Avatar ▾]
//
//  Comportement responsive :
//   - Mobile  : on garde menu + logo + avatar (le reste est masqué)
//   - Desktop : tout est visible
//
//  Le bouton [≡] ouvre un menu latéral (Drawer) — pour l'instant presque vide,
//  on ajoutera les options au fur et à mesure (profil, paramètres...).
//
//  Le bouton [+] ouvre le composeur de post (modal) — géré plus tard.
// ============================================================================

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, Plus, LogOut, User as UserIcon, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/layout/logo";
import { BoutonTheme } from "@/components/layout/bouton-theme";
import type { UtilisateurPublic } from "@/types";
import { toast } from "sonner";

interface BarreHauteProps {
  utilisateur: UtilisateurPublic; // l'utilisateur connecté
  onOuvrirModal?: () => void; // callback pour ouvrir le modal de publication
}

export function BarreHaute({ utilisateur, onOuvrirModal }: BarreHauteProps) {
  const router = useRouter();
  const [menuOuvert, setMenuOuvert] = useState(false);

  /**
   * Déconnexion :
   * 1. POST /api/auth/deconnexion → supprime le cookie
   * 2. Redirige vers /connexion
   */
  async function gererDeconnexion() {
    try {
      await fetch("/api/auth/deconnexion", {
        method: "POST",
        credentials: "include",
      });
      toast.success("Tu es déconnecté");
      router.push("/connexion");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la déconnexion");
    }
  }

  // Couleur d'avatar de l'utilisateur (fallback teal)
  const couleurAvatar = utilisateur.couleur ?? "#0d9488";

  return(
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur"
      /* sticky = reste collé en haut au scroll
         backdrop-blur = effet verre dépoli sur le fond */
    >
      <div className="flex items-center gap-2 px-3 sm:px-4 h-14">
        {/* ====================== GAUCHE : Menu + Logo ====================== */}
        <Sheet open={menuOuvert} onOpenChange={setMenuOuvert}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Ouvrir le menu" className="shrink-0">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>

          <SheetContent side="left" className="w-76">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Logo taille="sm" avecTexte={false} />
                <span>
                  <span className="text-primary">Wakh</span>
                  <span className="text-amber-500">tâane</span>
                </span>
              </SheetTitle>
            </SheetHeader>

            {/* Contenu du menu latéral (sera enrichi au fur et à mesure) */}
            <nav className="mt-6 space-y-1">
              <Button variant="ghost" className="w-full justify-start"
                onClick={() => setMenuOuvert(false)}
                asChild
                >
                  <Link href="/">
                     <UserIcon className="h-4 w-4 mr-2" />
                     Fil d&apos;actualité
                  </Link>
                </Button>

                <Button variant="ghost"
                  className="w-full justify-start"
                  onClick={() => {
                    setMenuOuvert(false);
                    toast.info("Profil — à venir dans une prochaine étape");
                  }}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Paramètres
                </Button>

                <Button
                  variant="ghost"
                  className="w-full justify-start text-destructive hover:text-destructive"
                  onClick={() => {
                    setMenuOuvert(false);
                    gererDeconnexion();
                  }}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Déconnexion
                </Button>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo + nom (caché sur très petit écran pour gagner de la place) */}
        <Logo taille="sm" className="hidden xs:flex" />

        {/* ====================== CENTRE : Recherche ====================== */}
        {/* Visible seulement à partir de md (768px) */}
        <div className="flex-1 max-w-md mx-auto hidden md:block">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />

            <Input type="search" placeholder="Rechercher..."
              className="pl-9 bg-secondary/50 border-transparent focus-visible:border-border"
              onChange={(e) => {
                // Pour l'instant la recherche ne fait rien, n'est pas implementé (à venir)
                // On garde juste le champ pour l'UI
                void e.target.value;
              }}
            />
          </div>
        </div>

        {/* Espace flexible pour pousser la droite sur mobile */}
        <div className="flex-1 md:hidden" />

        {/* ====================== DROITE : Actions ====================== */}
        <div className="flex items-center gap-1">
          {/* Toggle thème (clair/sombre/système) */}
          <BoutonTheme />

          {/* Bouton "+" pour créer un post.
              Si le parent a fourni onOuvrirModal (LayoutFeed), on OUVRE LE MODAL
              de publication. Sinon (barre haute seule, ex. page /post/[id]),
              on remonte simplement en haut du feed. */}
          <Button size="icon"
            onClick={() => {
              if (onOuvrirModal) {
                onOuvrirModal();
              } else if (typeof window !== "undefined") {
                window.scrollTo({ top: 0, behavior: "smooth" });
                toast.info("Bindal sa publication thia-kaw 👆🏾");
              }
            }}
            aria-label="Créer une publication"
            className="rounded-full bg-primary hover:bg-primary/90"
          >
            <Plus className="h-5 w-5" />
          </Button>

          {/* Menu utilisateur (au clic sur l'icône de profil (Avatar)) */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="ml-1 rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                aria-label="Menu utilisateur"
              >
                <Avatar className="h-9 w-9 border-2 border-background">
                  {/* AvatarFallback : si pas d'imageProfil, on affiche les initiales
                      sur fond de la couleur de l'utilisateur */}
                  <AvatarFallback
                    style={{ backgroundColor: couleurAvatar }}
                    className="text-white font-medium"
                  >
                    {utilisateur.initiales}
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="flex flex-col gap-1">
                <span className="font-medium">
                  {utilisateur.prenoms} {utilisateur.nom}
                </span>
                <span className="text-xs text-muted-foreground font-normal">
                  @{utilisateur.pseudo}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {/* Mon profil → page /profil/[pseudo] (elle existe depuis l'étape 3) */}
              <DropdownMenuItem onClick={() => router.push(`/profil/${utilisateur.pseudo}`)}>
                <UserIcon className="h-4 w-4 mr-2" />
                Mon profil
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast.info("Paramètres — à venir")}>
                <Settings className="h-4 w-4 mr-2" />
                Paramètres
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={gererDeconnexion}
                className="text-destructive focus:text-destructive"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>

      </div>
    </header>
  )

}