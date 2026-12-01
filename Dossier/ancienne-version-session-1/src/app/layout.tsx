import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { FournisseurTheme } from "@/components/fournisseur-theme";
import { Toaster as ToasterSonner } from "@/components/ui/sonner";

// ============================================================================
//  POLICES — Inter (corps de texte) + JetBrains Mono (code, si besoin)
// ----------------------------------------------------------------------------
//  next/font télécharge les polices à la compilation et les sert depuis
//  notre propre domaine (pas de requête vers Google Fonts → RGPD + perf).
//  La variable CSS --font-inter est ensuite consommée par Tailwind
//  (voir globals.css : --font-sans: var(--font-inter)).
// ============================================================================

const policeInter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap", // le texte s'affiche immédiatement avec une fallback
});

const policeMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

// Métadonnées de l'app (SEO + onglet navigateur)
export const metadata: Metadata = {
  title: "Wakhtâane — Publications & actus",
  description:
    "Application sociale de publications et d'actualités. Partagez vos pensées, images et idées.",
  keywords: ["Wakhtâane", "publications", "social", "actus", "réseau social"],
  authors: [{ name: "Wakhtâane" }],
  icons: {
    icon: "/logo.svg",
  },
};

// ============================================================================
//  LAYOUT RACINE
// ----------------------------------------------------------------------------
//  Ce composant enveloppe TOUTES les pages. On y branche :
//  - la classe de police sur <body>
//  - le ThemeProvider (mode clair/sombre) — doit englober toute l'app
//  - le Toaster (notifications shadcn) et Sonner (notifications modernes)
// ============================================================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      {/* suppressHydrationWarning : nécessaire car next-themes modifie la
          classe de <html> côté client AVANT React → sinon warning hydration */}
      <body
        className={`${policeInter.variable} ${policeMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {/* ThemeProvider :
            - attribute="class" → pose .dark sur <html> quand sombre
            - defaultTheme="system" → suit l'OS par défaut
            - enableSystem → autorise le mode « system »
            - disableTransitionOnChange → évite une animation floue au switch */}
        <FournisseurTheme
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <ToasterSonner />
        </FournisseurTheme>
      </body>
    </html>
  );
}
