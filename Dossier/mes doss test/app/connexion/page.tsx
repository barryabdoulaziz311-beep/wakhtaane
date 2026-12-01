// ============================================================================
//  PAGE : /connexion
// ----------------------------------------------------------------------------
//  Page de connexion. Même layout que /inscription pour cohérence.
// ============================================================================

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
        <FormulaireConnexion />
      </div>
    </main>
  );
}
