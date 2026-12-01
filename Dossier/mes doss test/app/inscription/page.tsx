// ============================================================================
//  PAGE : /inscription
// ----------------------------------------------------------------------------
//  Page d'inscription. Layout centré avec fond en dégradé discret.
//  Le formulaire lui-même est dans src/components/auth/formulaire-inscription.tsx
//  (on sépare page server-side et composant client-side pour la clarté).
// ============================================================================

import { FormulaireInscription } from "@/components/auth/formulaire-inscription";
import { Logo } from "@/components/layout/logo";
import { BoutonTheme } from "@/components/layout/bouton-theme";

export default function PageInscription() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/30">
      {/* Petite barre haute avec le logo à gauche et le toggle thème à droite */}
      <header className="flex items-center justify-between p-4">
        <Logo taille="sm" />
        <BoutonTheme />
      </header>

      {/* Conteneur centré pour le formulaire */}
      <div className="flex-1 flex items-center justify-center p-4">
        <FormulaireInscription />
      </div>
    </main>
  );
}
