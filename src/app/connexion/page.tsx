// ============================================================================
//  PAGE : /connexion
// ----------------------------------------------------------------------------
//  Page de connexion. Même layout que /inscription pour cohérence.
//
//  🛠 BUG CORRIGÉ (v2.4) — le build de production échouait ici :
//  FormulaireConnexion appelle useSearchParams() (pour lire ?suivant=/xxx
//  et y revenir après login). Or Next.js PRÉGÉNÈRE les pages statiques au
//  build — et les paramètres d'URL n'existent pas encore à ce moment-là.
//  La règle : tout composant qui lit l'URL doit être chargé CÔTÉ CLIENT,
//  dans une frontière <Suspense> (le serveur affiche le fallback pendant
//  que le navigateur, lui, connaît la vraie URL).
//  En dev ça ne se voit pas (tout est rendu à la demande) — c'est le
//  `next build` qui le révèle. D'où l'intérêt de builder AVANT de déployer !
// ============================================================================

import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { FormulaireConnexion } from "@/components/auth/formulaire-connexion";
import { Logo } from "@/components/layout/logo";
import { BoutonTheme } from "@/components/layout/bouton-theme";

export default function PageConnexion() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/30">
      <header className="flex items-center justify-between p-4">
        <Logo taille="sm" />
        <BoutonTheme />
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        {/* Suspense : pendant le rendu statique (build), Next.js affiche ce
            fallback ; le vrai formulaire arrive côté client, où l'URL
            (donc ?suivant=) est connue. */}
        <Suspense
          fallback={
            <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              Chargement du formulaire…
            </div>
          }
        >
          <FormulaireConnexion />
        </Suspense>
      </div>
    </main>
  );
}
