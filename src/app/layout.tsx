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

// ============================================================================
//  MÉTADONNÉES — ⚡(v2.5) enrichies pour le déploiement
// ----------------------------------------------------------------------------
//  Ce qu'on voit et où :
//   - title / description → l'onglet du navigateur ET les résultats Google
//   - openGraph           → le cadre qui s'affiche quand on PARTAGE un lien
//     (WhatsApp, Facebook, Discord...) : image + titre + description.
//     Sans ça, les partages de /post/[id] s'affichent nus.
//   - metadataBase        → l'URL de base pour construire les liens absolus
//     (OpenGraph exige des URLs COMPLÈTES). En prod, définis la variable
//     NEXT_PUBLIC_URL_SITE dans Netlify — sinon c'est localhost qui sert
//     de repli (sans casser le dev).
//   - icons               → /logo.svg existe désormais dans public/ (il
//     manquait avant → favicon cassée dans l'onglet).
// ============================================================================
const urlSite = process.env.NEXT_PUBLIC_URL_SITE ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(urlSite),
  title: {
    default: "Wakhtâane — Le fil des actus et pensées",
    template: "%s — Wakhtâane", // les pages peuvent définir title: "..." → "… — Wakhtâane"
  },
  description:
    "Réseau social de publications et d'actualités. Partagez vos pensées, vos images et vos idées, suivez vos proches et discutez.",
  keywords: ["Wakhtâane", "publications", "social", "actus", "réseau social", "Sénégal"],
  authors: [{ name: "Wakhtâane" }],
  openGraph: {
    type: "website",
    siteName: "Wakhtâane",
    locale: "fr_FR",
    title: "Wakhtâane — Le fil des actus et pensées",
    description:
      "Réseau social de publications et d'actualités. Partagez vos pensées, vos images et vos idées.",
    images: [{ url: "/logo.svg", width: 512, height: 512, alt: "Logo Wakhtâane" }],
  },
  twitter: {
    card: "summary", // carte compacte (le logo suffit — pas de bannière pour l'instant)
    title: "Wakhtâane — Le fil des actus et pensées",
    description:
      "Réseau social de publications et d'actualités. Partagez vos pensées, vos images et vos idées.",
  },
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
