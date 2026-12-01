// ============================================================================
//  COMPOSANT : Logo
// ----------------------------------------------------------------------------
//  Logo de Wakhtâane : icône Lucide « Radio » (le nom Wakhtâane évoque
//  « l'heure / le moment » en wolof, l'idée de diffuser l'actualité du moment).
//  On combine l'icône avec le texte du nom dans un dégradé teal → ambre.
//
//  Props :
//    - taille : "sm" | "md" | "lg"  → taille du logo + texte
//    - avecTexte : boolean           → afficher ou non le texte « Wakhtâane »
//    - className : string            → classes Tailwind additionnelles
// ============================================================================

import { Radio } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  taille?: "sm" | "md" | "lg";
  avecTexte?: boolean;
  className?: string;
}

// Tableau des tailles : on définit les classes Tailwind pour chaque niveau
const TAILLES = {
  sm: {
    icone: "h-5 w-5",               // 20px
    conteneur: "h-8 w-8",          // cercle de 32px
    texte: "text-base font-bold", // 16px
  },

  md: {
    icone: "h-6 w-6",               // 24px
    conteneur: "h-10 w-10",        // 40px
    texte: "text-lg font-bold",   // 18px
  },

  lg: {
    icone: "h-10 w-10",               // 40px
    conteneur: "h-16 w-16",          // 64px
    texte: "text-2xl font-bold",    // 24px
  },

} as const;

export function Logo({ taille = "md", avecTexte = true, className }: LogoProps ) { //Les = des decls sont des valeurs par défaut si non valeurs fournis
  const t = TAILLES[taille];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* Cercle avec dégradé teal -> ambre, contenant l'icône Radio */}
      <div
        className={cn(
          "flex items-center justify-center rounded-full text-white shadow-sm",
          "bg-linear-to-br from-primary to-amber-500", // dégradé teal -> ambre
          t.conteneur
        )}
        aria-hidden="true"
      >
        <Radio className={t.icone} />
      </div>

      {avecTexte && (
        <span className={cn("tracking-tight", t.texte)}>
          {/* On colore « Wakht » en primary et « âane » en accent ambre
              pour rappeler le dégradé du logo */}
          <span className="text-primary">Wakh</span>
          <span className="text-amber-500">tâane</span>
        </span>
      )}

    </div>
  );

}