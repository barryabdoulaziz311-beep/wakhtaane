"use client";

// ============================================================================
//  COMPOSANT : FournisseurTheme
// ----------------------------------------------------------------------------
//  Enveloppe next-themes pour gérer le mode clair / sombre / système.
//
//  next-themes pose la classe `.dark` sur <html> quand le thème sombre est
//  actif. Le CSS (globals.css) définit alors des variables différentes pour
//  `.dark`, et tous nos composants s'adaptent automatiquement.
//
//  ⚠️  Ce composant DOIT être un Client Component ("use client") car il
//      utilise useState/useEffect pour suivre le thème côté navigateur.
// ============================================================================

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

// On réutilise les props du provider officiel (évite de réinventer)
type FournisseurThemeProps = ComponentProps<typeof NextThemesProvider>;

export function FournisseurTheme({ children, ...props }: FournisseurThemeProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
