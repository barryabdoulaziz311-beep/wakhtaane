"use client";

// ============================================================================
//  COMPOSANT : FournisseurTheme — ⚡(v2.8) notre gestionnaire de thème MAISON
// ----------------------------------------------------------------------------
//  AVANT (jusqu'à v2.7) : ce fichier enveloppait la bibliothèque next-themes.
//  POURQUOI ON LA REMPLACE ?
//  next-themes rend une balise <script> DEPUIS un composant client (c'est son
//  mini-script anti-flash). Or React 19.2 — embarqué avec Next.js 16 —
//  REFUSE les <script> rendus côté client :
//    « Encountered a script tag while rendering React component. Scripts
//      inside React components are never executed when rendering on the
//      client. »
//  Traduction : un script créé par React dans le navigateur ne S'EXÉCUTE
//  JAMAIS (les navigateurs n'exécutent que les scripts présents dans le HTML
//  reçu du serveur). Le correctif officiel n'est pas sorti (next-themes 0.4.6
//  est la dernière version) → plutôt que patcher ou changer de paquet, on
//  écrit les ~90 lignes nous-mêmes. Bonus : zéro dépendance, tout est lu.
//
//  LA BONNE ARCHITECTURE (celle que React recommande) :
//   - le MINI-SCRIPT ANTI-FLASH vit dans layout.tsx (un Server Component) :
//     rendu dans le HTML envoyé au navigateur → il s'exécute VRAIMENT, avant
//     le premier affichage, et pose la classe .dark s'il faut ;
//   - CE FOURNISSEUR (client, lui) gère l'état React : lire/écrire la
//     préférence (localStorage), suivre le thème de l'OS en mode « system »,
//     appliquer la classe .dark sur <html>.
//
//  MÊME API QUE next-themes (migration transparente) :
//   - <FournisseurTheme> … </FournisseurTheme>  (plus de props nécessaires :
//     classe + système par défaut, c'est notre comportement fixe)
//   - useTheme() → { theme, themeResolu, setTheme }
//       theme        : la PRÉFÉRENCE choisie ("light" | "dark" | "system")
//       themeResolu  : ce qui est réellement affiché ("light" | "dark") —
//                      utile : en mode system, c'est l'OS qui décide
//       setTheme(x)  : change la préférence ET la persiste
// ============================================================================

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// La clé localStorage — le mini-script de layout.tsx lit LA MÊME. Si tu la
// changes ici, change-la là-bas aussi (sinon flash au rechargement !).
export const CLE_STOCKAGE_THEME = "wakhtaane-theme";

export type Theme = "light" | "dark" | "system";

interface ContexteTheme {
  theme: Theme; // la préférence (peut être "system")
  themeResolu: "light" | "dark"; // ce qui est affiché (jamais "system")
  setTheme: (theme: Theme) => void;
}

const Contexte = createContext<ContexteTheme | null>(null);

export function FournisseurTheme({ children }: { children: ReactNode }) {
  // La préférence. « system » au premier rendu : côté serveur on ne peut pas
  // lire localStorage (le HTML se construit AVANT de connaître le navigateur)
  // → on démarre neutre, on lit la vraie valeur juste après le montage.
  const [theme, setThemeEtat] = useState<Theme>("system");
  const [themeResolu, setThemeResolu] = useState<"light" | "dark">("light");
  // « pret » = la préférence stockée a été lue. Avant ça, on ne TOUCHE PAS à
  // la classe .dark : le mini-script de layout.tsx l'a déjà posée correctement
  // avant React — si on appliquait "system" avant d'avoir lu la préférence,
  // on risquerait de contredire le script (bref flash inverse).
  const [pret, setPret] = useState(false);

  // ---- 1. Au montage : lire la préférence enregistrée ---------------------
  useEffect(() => {
    const stockee = localStorage.getItem(CLE_STOCKAGE_THEME);
    setThemeEtat(stockee === "light" || stockee === "dark" ? stockee : "system");
    setPret(true);
  }, []);

  // ---- 2. Appliquer le thème à <html> (+ suivre l'OS en mode system) ------
  useEffect(() => {
    if (!pret) return; // le mini-script s'en est chargé avant React

    // prefers-color-scheme : la préférence sombre/clair de l'OS
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    function appliquer() {
      const resolu: "light" | "dark" =
        theme === "system" ? (media.matches ? "dark" : "light") : theme;
      setThemeResolu(resolu);
      // La classe .dark sur <html> : c'est ELLE que globals.css écoute pour
      // basculer toutes les variables de couleurs.
      document.documentElement.classList.toggle("dark", resolu === "dark");
    }

    appliquer();

    // En mode system, si l'utilisateur change le réglage de son OS (jour →
    // nuit automatique), on suit en direct. Nettoyage au changement d'effet.
    if (theme === "system") {
      media.addEventListener("change", appliquer);
      return () => media.removeEventListener("change", appliquer);
    }
  }, [theme, pret]);

  // ---- 3. Changer de thème : persister PUIS appliquer ---------------------
  function setTheme(nouveau: Theme) {
    localStorage.setItem(CLE_STOCKAGE_THEME, nouveau);
    setThemeEtat(nouveau);
  }

  return (
    <Contexte.Provider value={{ theme, themeResolu, setTheme }}>
      {children}
    </Contexte.Provider>
  );
}

// Le hook consommateur — même forme que next-themes (bouton-theme.tsx et
// ui/sonner.tsx n'ont eu que leur import à changer).
export function useTheme(): ContexteTheme {
  const contexte = useContext(Contexte);
  if (!contexte) {
    throw new Error(
      "useTheme doit être appelé à l'intérieur de <FournisseurTheme>"
    );
  }
  return contexte;
}
