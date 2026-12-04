// ============================================================================
//  COMPOSANT : BarreHaute
// ----------------------------------------------------------------------------
//  Barre supérieure de l'application (visible sur la page feed).
//
//  Contenu :
//   [Gauche]  [≡ menu] [Logo]
//   [Centre]  « Wakhtâane » — ⚡(v2.11) le nom de l'app, TOUJOURS centré
//   [Droite]  [🔍 recherche — desktop lg+] [🌙 toggle thème] [🔔 notifs] [+] [Avatar ▾]
//
//  Comportement responsive :
//   - Mobile  : menu + nom centré + actions à droite (recherche masquée)
//   - Desktop : ⚡(v2.12) le bloc d'actions est poussé au bord DROIT
//               (ressort flex-1 toujours visible — avant, il était md:hidden
//               et les options restaient collées au logo à gauche)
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
// ⚡(v2.13) — la cloche à notifications (badge non-lues → page /notifications)
import { ClocheNotifications } from "@/components/notifications/cloche-notifications";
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
      {/* ⚡(v2.11) — relative : le repère du nom centré (position absolute
          se réfère au parent positionné le plus proche — sans ça, le nom
          se centrerait par rapport à la PAGE entière, pas à la barre) */}
      <div className="relative flex items-center gap-2 px-3 sm:px-4 h-14">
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

        {/* Logo seul (le nom vit désormais AU CENTRE — il ne sert plus rien
            d'écrire « Wakhtâane » aux DEUX endroits) */}
        <Logo taille="sm" className="hidden xs:flex" />

        {/* ====================================================================
            ⚡(v2.11) — LE NOM DE L'APP, CENTRÉ AU MILLIMÈTRE
            --------------------------------------------------------------------
            Le pattern « absolute left-1/2 -translate-x-1/2 » :
              - absolute         → sort du flux flex (les blocs gauche/droite
                                  ne le « poussent » pas) ;
              - left-1/2         → bord GAUCHE au milieu de la barre ;
              - -translate-x-1/2 → on recule de MOITIÉ de sa propre largeur
                                  → c'est le CENTRE du mot qui tombe sur le
                                  milieu de la barre, quelle que soit sa
                                  largeur. C'est LE pattern du « vrai centre ».
            pointer-events-none sur l'enveloppe : le mot ne bloque les clics
            de RIEN en dessous ; pointer-events-auto sur le Link : le mot
            reste cliquable (retour au fil), comme le logo de X ou Facebook.
            ==================================================================== */}
        <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none">
          <Link
            href="/"
            aria-label="Wakhtâane — retour au fil d'actualité"
            className="pointer-events-auto text-lg font-bold tracking-tight hover:opacity-80 transition-opacity whitespace-nowrap"
          >
            <span className="text-primary">Wakh</span>
            <span className="text-amber-500">tâane</span>
          </Link>
        </div>

        {/* ====================== MILIEU : respiration ====================== */}
        {/* ⚡(v2.12) — BUG CORRIGÉ : ce ressort était « md:hidden », donc
            invisible sur desktop → la recherche, le thème, le « + » et
            l'avatar restaient collés au logo, à GAUCHE de la barre.
            Désormais flex-1 SANS CONDITION : le bloc de droite est poussé
            au bord DROIT sur tous les écrans, le nom reste centré
            (absolute left-1/2), le menu à gauche. */}
        <div className="flex-1" />

        {/* ====================== DROITE : Actions ====================== */}
        <div className="flex items-center gap-1">
          {/* ⚡(v2.11) — La recherche a déménagé du centre (place au nom !)
              vers ici, compacte, visible seulement sur grand écran (lg+).
              Elle reste décorative (pas encore branchée) — même code, nouvelle
              adresse, w-44 au lieu de max-w-md pour laisser la place au nom. */}
          <div className="relative hidden lg:block mr-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />

            <Input type="search" placeholder="Rechercher..."
              className="w-44 xl:w-56 pl-9 bg-secondary/50 border-transparent focus-visible:border-border"
              onChange={(e) => {
                // Pour l'instant la recherche ne fait rien, n'est pas implementé (à venir)
                // On garde juste le champ pour l'UI
                void e.target.value;
              }}
            />
          </div>

          {/* Toggle thème (clair/sombre/système) */}
          <BoutonTheme />

          {/* ⚡(v2.13) — Cloche à notifications : badge rouge du nombre de
              non-lues, rafraîchi toutes les 30 s ; le clic → /notifications.
              Placée près du thème : deux consultations, avant les actions
              de création (le « + »). */}
          <ClocheNotifications />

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
