// ============================================================================
//  COMPOSANT : BoutonTheme
// ----------------------------------------------------------------------------
//  Bouton qui bascule entre clair / sombre / système.
//  Utilise next-themes (installé et configuré dans layout.tsx).
//
//  Comportement :
//    - Au clic : cycle clair → sombre → système → clair...
//    - Affiche l'icône correspondante ( Soleil / Lune / Écran )
//    - Hydratation : on n'affiche l'icône qu'après montage (sinon mismatch SSR)
// ============================================================================

"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, MonitorSmartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BoutonTheme() {
  // useTheme() expose: theme (actuel), themes (liste), setTheme
  const { theme, setTheme } = useTheme();

  // next-themes ne connaît le thème qu'après hydratation côté client.
  // Si on affiche l'icône avant, on aura un mismatch SSR → erreur React.
  // On utilise donc un état "monte" qui passe à true après le premier render.
  // (Pattern officiel recommandé par next-themes — voir leur doc.)
  const [estMonte, setEstMonte] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- pattern requis par next-themes
  useEffect(() => setEstMonte(true), []);

  // Cycle des thèmes : clair -> sombre -> système -> clair...
  const cycle = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  // Icône selon le thème actuel
  const Icone = theme === "light" ? Sun : theme === "dark" ? Moon : MonitorSmartphone;

  // Label pour l'accessibilité (aria-label)
  const label = theme === "light" ? "Mode clair" : theme === "dark" ? "Mode sombre" : "Mode système";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={cycle}
      aria-label={`Thème actuel : ${label}. Cliquez pour changer.`}
      title={label}
      className="rounded-full"
    >
      {/* On ne rend l'icône qu'après montage pour éviter le mismatch SSR */}
      {estMonte ? <Icone className="h-5 w-5" /> : <Sun className="h-5 w-5 opacity-0" />}
    </Button>
  )

}