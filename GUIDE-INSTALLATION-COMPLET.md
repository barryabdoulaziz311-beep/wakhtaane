# Guide d'installation complet — Wakhtâane (de zéro)

> Ce guide te permet de recréer **tout le projet Wakhtâane** à partir d'un dossier vide.
> Chaque étape est détaillée, chaque commande est explicite, chaque fichier est donné intégralement.
>
> **Durée totale** : ~30-45 minutes
> **Niveau** : débutant à intermédiaire (il faut savoir ouvrir un terminal)

---

## Sommaire

1. [Prérequis (logiciels à installer)](#1-prérequis-logiciels-à-installer)
2. [Créer le projet Next.js de base](#2-créer-le-projet-nextjs-de-base)
3. [Installer shadcn/ui et les composants](#3-installer-shadcnui-et-les-composants)
4. [Installer Prisma + bcrypt + JWT](#4-installer-prisma--bcrypt--jwt)
5. [Configurer les variables d'environnement](#5-configurer-les-variables-denvironnement)
6. [Le schéma de base de données (Prisma)](#6-le-schéma-de-base-de-données-prisma)
7. [Les fichiers de configuration](#7-les-fichiers-de-configuration)
8. [Les types partagés](#8-les-types-partagés)
9. [Les utilitaires (lib)](#9-les-utilitaires-lib)
10. [Le proxy (protection des routes)](#10-le-proxy-protection-des-routes)
11. [Les API routes (backend)](#11-les-api-routes-backend)
12. [Les composants (frontend)](#12-les-composants-frontend)
13. [Les pages](#13-les-pages)
14. [Initialiser la base de données](#14-initialiser-la-base-de-données)
15. [Démarrer et tester](#15-démarrer-et-tester)
16. [Vérification finale](#16-vérification-finale)

> 📌 **À lire aussi après installation** : `CARTOGRAPHIE.md` (carte visuelle du projet) et `worklog.md` (journal de bord).

---

## 1. Prérequis (logiciels à installer)

Avant de commencer, tu dois avoir ces 3 logiciels sur ta machine.

### 1.1 Node.js (version 20 minimum)

Vérifie :
```bash
node --version
# doit afficher v20.x.x ou plus
```

Si tu ne l'as pas : télécharge-le sur https://nodejs.org/ (version LTS recommandée).

### 1.2 Bun (notre gestionnaire de paquets)

Vérifie :
```bash
bun --version
# doit afficher 1.1.x ou plus
```

Si tu ne l'as pas :

**Sur macOS / Linux / WSL :**
```bash
curl -fsSL https://bun.sh/install | bash
```

**Sur Windows (PowerShell) :**
```powershell
irm bun.sh/install.ps1 | iex
```

Après l'installation, **ferme et rouvre ton terminal**, puis vérifie à nouveau `bun --version`.

> 💡 **Pourquoi Bun ?** C'est un runtime JavaScript ultra-rapide (écrit en Zig) qui remplace npm. Il est 10x plus rapide pour `install` et supporte nativement TypeScript. On l'utilise pour TOUTES les commandes dans ce projet.

### 1.3 Git (optionnel mais recommandé)

Vérifie :
```bash
git --version
```

Si tu ne l'as pas : https://git-scm.com/

---

## 2. Créer le projet Next.js de base

### 2.1 Créer un dossier vide et s'y placer

```bash
mkdir wakhtane
cd wakhtane
```

### 2.2 Initialiser le projet Next.js

```bash
bunx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*" --no-eslint-config-airbnb --use-bun
```

**Explication des options** :
- `.` → crée le projet dans le dossier courant
- `--typescript` → utilise TypeScript
- `--tailwind` → installe Tailwind CSS
- `--app` → utilise l'App Router (nouvelle convention Next.js)
- `--src-dir` → met le code dans `src/` (plus propre)
- `--import-alias "@/*"` → permet d'importer avec `@/components/...` au lieu de `../../components/...`
- `--use-bun` → utilise bun comme gestionnaire de paquets

Pendant l'installation, Next.js te pose des questions. Réponds :
- **Would you like to use ESLint?** → `Yes`
- **Would you like to customize the default import alias?** → `No`

À la fin tu dois avoir une structure comme ça :
```
wakhtane/
├── src/
│   └── app/
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── public/
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── ...
```

### 2.3 Vérifier que le serveur démarre

```bash
bun run dev
```

Ouvre http://localhost:3000 → tu dois voir la page d'accueil par défaut de Next.js.

Arrête le serveur avec `Ctrl+C`.

---

## 3. Installer shadcn/ui et les composants

### 3.1 Initialiser shadcn/ui

```bash
bunx shadcn@latest init
```

Réponds aux questions :
- **Which color would you like to use as base color?** → `Neutral`
- **Do you want to use CSS variables for theming?** → `Yes`

Cela crée le fichier `components.json` et installe les dépendances de base (Radix UI, lucide-react, etc.).

### 3.2 Installer les composants nécessaires

```bash
bunx shadcn@latest add button input label textarea card avatar dropdown-menu sheet sonner
```

Cette commande crée les fichiers dans `src/components/ui/`. On utilisera ces composants tout au long du projet.

### 3.3 Installer next-themes (pour le mode sombre)

```bash
bun add next-themes
```

---

## 4. Installer Prisma + bcrypt + JWT

### 4.1 Prisma (ORM base de données)

```bash
bun add prisma @prisma/client
ou si ça essoue :
bun add prisma@latest @prisma/client@latest
```

### 4.2 bcryptjs (hashage mots de passe)

```bash
bun add bcryptjs
bun add -d @types/bcryptjs
```

### 4.3 jsonwebtoken (JWT pour l'authentification)

```bash
bun add jsonwebtoken
bun add -d @types/jsonwebtoken
```

---

## 5. Configurer les variables d'environnement

### 5.1 Créer le fichier `.env` à la racine du projet

Crée un fichier nommé exactement `.env` (avec le point au début) à la racine, et colle le contenu suivant :

```bash
# Base de données (SQLite fichier local en dev)
DATABASE_URL="file:./db/custom.db"

# Authentification
# ⚠️ En production, génère une vraie clé avec : openssl rand -base64 64
JWT_SECRET="wakhtane-secret-dev-local-a-changer-en-production-1234567890"
JWT_EXPIRES_IN="7d"

# URL publique de l'app
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 5.2 Ajouter `.env` au `.gitignore`

Ouvre le fichier `.gitignore` (créé par Next.js) et vérifie qu'il contient la ligne `.env` (ou ajoute-la à la fin) :

```bash
# à la fin du fichier .gitignore :
.env
```

> ⚠️ **JAMAIS** de committer `.env` avec de vraies clés en production.

---

## 6. Le schéma de base de données (Prisma)

### 6.1 Initialiser Prisma

```bash
bunx prisma init --datasource-provider sqlite
```

Cela crée :
- Le dossier `prisma/` avec un fichier `schema.prisma`
- Le dossier `db/` (pour le fichier SQLite)

### 6.2 Remplacer le contenu de `prisma/schema.prisma`

Ouvre `prisma/schema.prisma` et remplace TOUT son contenu par :

```prisma
// ============================================================================
//  SCHÉMA PRISMA — Wakhtâane
//  3 modèles : Utilisateur, Post, Media
// ============================================================================

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

// Modèle Utilisateur : un utilisateur inscrit
model Utilisateur {
  id          String   @id @default(cuid())
  email       String   @unique
  pseudo      String   @unique
  prenoms     String
  nom         String?
  motDePasse  String                        // hashé avec bcrypt
  imageProfil String?
  couleur     String   @default("#0d9488")  // couleur d'avatar par défaut
  initiales   String                        // 2 lettres dérivées du prénom
  bio         String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  posts Post[]
}

// Modèle Post : une publication dans le feed
model Post {
  id        String   @id @default(cuid())
  auteurId  String
  contenu   String                          // texte du post (max ~500 caractères)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  auteur Utilisateur @relation(fields: [auteurId], references: [id], onDelete: Cascade)
  medias Media[]

  @@index([createdAt])
}

// Modèle Media : une image attachée à un post (jusqu'à 4)
model Media {
  id        String @id @default(cuid())
  postId    String
  url       String
  ordre     Int                          // position 0-3
  largeur   Int?
  hauteur   Int?

  post Post @relation(fields: [postId], references: [id], onDelete: Cascade)

  @@index([postId])
}
```

---

## 7. Les fichiers de configuration

### 7.1 Remplacer `src/app/globals.css`

Ouvre `src/app/globals.css` et remplace TOUT son contenu par :

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

/* ============================================================================
   TOKENS DE DESIGN — WAKHTÂANE
   Palette : teal (#0d9488) + ambre (#f59e0b)
   ============================================================================ */

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-inter);
  --font-mono: var(--font-mono);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

/* MODE CLAIR */
:root {
  --radius: 0.75rem;
  --background: oklch(0.99 0.005 180);
  --foreground: oklch(0.21 0.02 240);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.21 0.02 240);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.21 0.02 240);
  --primary: oklch(0.60 0.118 184.704);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.96 0.018 184.704);
  --secondary-foreground: oklch(0.30 0.05 184.704);
  --muted: oklch(0.97 0.005 240);
  --muted-foreground: oklch(0.55 0.015 240);
  --accent: oklch(0.96 0.04 70.08);
  --accent-foreground: oklch(0.40 0.13 70.08);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.91 0.01 240);
  --input: oklch(0.91 0.01 240);
  --ring: oklch(0.60 0.118 184.704);
  --chart-1: oklch(0.60 0.118 184.704);
  --chart-2: oklch(0.769 0.188 70.08);
  --chart-3: oklch(0.627 0.265 303.9);
  --chart-4: oklch(0.696 0.17 162.48);
  --chart-5: oklch(0.704 0.191 22.216);
  --sidebar: oklch(0.985 0.005 180);
  --sidebar-foreground: oklch(0.21 0.02 240);
  --sidebar-primary: oklch(0.60 0.118 184.704);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.96 0.018 184.704);
  --sidebar-accent-foreground: oklch(0.30 0.05 184.704);
  --sidebar-border: oklch(0.91 0.01 240);
  --sidebar-ring: oklch(0.60 0.118 184.704);
}

/* MODE SOMBRE */
.dark {
  --background: oklch(0.16 0.015 240);
  --foreground: oklch(0.96 0.005 240);
  --card: oklch(0.21 0.018 240);
  --card-foreground: oklch(0.96 0.005 240);
  --popover: oklch(0.21 0.018 240);
  --popover-foreground: oklch(0.96 0.005 240);
  --primary: oklch(0.70 0.13 184.704);
  --primary-foreground: oklch(0.15 0.02 240);
  --secondary: oklch(0.27 0.025 240);
  --secondary-foreground: oklch(0.96 0.005 240);
  --muted: oklch(0.27 0.015 240);
  --muted-foreground: oklch(0.71 0.015 240);
  --accent: oklch(0.30 0.06 70.08);
  --accent-foreground: oklch(0.85 0.13 70.08);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.70 0.13 184.704);
  --chart-1: oklch(0.70 0.13 184.704);
  --chart-2: oklch(0.769 0.188 70.08);
  --chart-3: oklch(0.627 0.265 303.9);
  --chart-4: oklch(0.696 0.17 162.48);
  --chart-5: oklch(0.704 0.191 22.216);
  --sidebar: oklch(0.21 0.018 240);
  --sidebar-foreground: oklch(0.96 0.005 240);
  --sidebar-primary: oklch(0.70 0.13 184.704);
  --sidebar-primary-foreground: oklch(0.15 0.02 240);
  --sidebar-accent: oklch(0.27 0.025 240);
  --sidebar-accent-foreground: oklch(0.96 0.005 240);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.70 0.13 184.704);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background-color: var(--border); border-radius: 5px; }
  ::-webkit-scrollbar-thumb:hover { background-color: var(--muted-foreground); }
}
```

### 7.2 Remplacer `src/app/layout.tsx`

Ouvre `src/app/layout.tsx` et remplace TOUT son contenu par :

```tsx
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { FournisseurTheme } from "@/components/fournisseur-theme";
import { Toaster as ToasterSonner } from "@/components/ui/sonner";

const policeInter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const policeMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wakhtâane — Publications & actus",
  description: "Application sociale de publications et d'actualités.",
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${policeInter.variable} ${policeMono.variable} font-sans antialiased bg-background text-foreground`}
      >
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
```

---

## 8. Les types partagés

### 8.1 Créer le fichier `src/types/index.ts`

Crée le dossier `src/types/` puis le fichier `src/types/index.ts` avec ce contenu :

```ts
// ============================================================================
//  TYPES PARTAGÉS — Wakhtâane
//  Types utilisés à la fois côté serveur et côté client.
// ============================================================================

// L'utilisateur tel qu'on peut le transmettre au client (sans mot de passe)
export interface UtilisateurPublic {
  id: string;
  email: string;
  pseudo: string;
  prenoms: string;
  nom: string | null;
  imageProfil: string | null;
  couleur: string;
  initiales: string;
  bio: string | null;
  createdAt: string;
}

// Un média (image) attaché à un post
export interface MediaPublic {
  id: string;
  url: string;
  ordre: number;
  largeur: number | null;
  hauteur: number | null;
}

// Un post tel qu'affiché dans le feed
export interface PostAvecAuteur {
  id: string;
  contenu: string;
  createdAt: string;
  updatedAt: string;
  auteur: UtilisateurPublic;
  medias: MediaPublic[];
}

// Réponse standardisée des API routes
export interface ReponseApi<T = unknown> {
  ok: boolean;
  message?: string;
  donnees?: T;
  erreurs?: Record<string, string>;
}
```

---

## 9. Les utilitaires (lib)

### 9.1 Vérifier que `src/lib/db.ts` existe

Le fichier `src/lib/db.ts` est normalement créé par l'init de shadcn. Vérifie qu'il contient :

```ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ?? new PrismaClient({ log: ['query'] })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
```

S'il n'existe pas, crée-le avec ce contenu.

### 9.2 Créer `src/lib/auth.ts`

Crée le fichier `src/lib/auth.ts` avec ce contenu :

```ts
// ============================================================================
//  LIB : auth — utilitaires d'authentification (JWT + bcrypt + cookies)
// ============================================================================

import bcrypt from "bcryptjs";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

export const NOM_COOKIE_AUTH = "wakhtane_token";
const DUREE_COOKIE_SECONDES = 7 * 24 * 60 * 60; // 7 jours

// ============================================================================
//  MOTS DE PASSE (bcrypt)
// ============================================================================

export async function hashMotDePasse(motDePasseClair: string): Promise<string> {
  return bcrypt.hash(motDePasseClair, 10);
}

export async function verifierMotDePasse(
  motDePasseClair: string,
  hashStocke: string
): Promise<boolean> {
  return bcrypt.compare(motDePasseClair, hashStocke);
}

// ============================================================================
//  JWT (JSON Web Tokens)
// ============================================================================

interface ChargeUtileJeton {
  idUtilisateur: string;
  pseudo: string;
}

export function creerJeton(utilisateur: { id: string; pseudo: string }): string {
  const cle = process.env.JWT_SECRET;
  if (!cle) {
    throw new Error("[Wakhtâane] JWT_SECRET manquant");
  }
  return jwt.sign(
    { idUtilisateur: utilisateur.id, pseudo: utilisateur.pseudo } satisfies ChargeUtileJeton,
    cle,
    { expiresIn: process.env.JWT_EXPIRES_IN ?? "7d" }
  );
}

export function verifierJeton(jeton: string): ChargeUtileJeton | null {
  const cle = process.env.JWT_SECRET;
  if (!cle) return null;
  try {
    const payload = jwt.verify(jeton, cle) as JwtPayload & ChargeUtileJeton;
    return { idUtilisateur: payload.idUtilisateur, pseudo: payload.pseudo };
  } catch {
    return null;
  }
}

// ============================================================================
//  COOKIES httpOnly
// ============================================================================

export async function definirCookieAuth(reponse: Response, jeton: string): Promise<void> {
  reponse.headers.append(
    "Set-Cookie",
    [
      `${NOM_COOKIE_AUTH}=${jeton}`,
      "HttpOnly",
      "Secure",
      "SameSite=Lax",
      `Max-Age=${DUREE_COOKIE_SECONDES}`,
      "Path=/",
    ].join("; ")
  );
}

export async function supprimerCookieAuth(reponse: Response): Promise<void> {
  reponse.headers.append(
    "Set-Cookie",
    [
      `${NOM_COOKIE_AUTH}=`,
      "HttpOnly",
      "Secure",
      "SameSite=Lax",
      "Max-Age=0",
      "Path=/",
    ].join("; ")
  );
}

// ============================================================================
//  UTILISATEUR COURANT
// ============================================================================

export async function obtenirUtilisateurCourant() {
  const stockeur = await cookies();
  const jeton = stockeur.get(NOM_COOKIE_AUTH)?.value;
  if (!jeton) return null;

  const payload = verifierJeton(jeton);
  if (!payload) return null;

  const utilisateur = await db.utilisateur.findUnique({
    where: { id: payload.idUtilisateur },
    select: {
      id: true, email: true, pseudo: true, prenoms: true, nom: true,
      imageProfil: true, couleur: true, initiales: true, bio: true, createdAt: true,
    },
  });

  return utilisateur;
}
```

---

## 10. Le proxy (protection des routes)

### 10.1 Créer `src/proxy.ts`

> ⚠️ **Important** : Dans Next.js 16, ce fichier s'appelle `proxy.ts` (plus `middleware.ts`). La fonction doit s'appeler `proxy`.

Crée le fichier `src/proxy.ts` avec ce contenu :

```ts
// ============================================================================
//  PROXY — Protection des routes (anciennement "middleware" dans Next.js 15)
// ============================================================================

import { NextResponse, type NextRequest } from "next/server";
import { NOM_COOKIE_AUTH } from "@/lib/auth";

const ROUTES_PROTEGEES = ["/"];
const ROUTES_INVITES = ["/connexion", "/inscription"];

export function proxy(requete: NextRequest) {
  const chemin = requete.nextUrl.pathname;
  const jeton = requete.cookies.get(NOM_COOKIE_AUTH)?.value;

  const estConnecte = Boolean(jeton);
  const estProtege = ROUTES_PROTEGEES.includes(chemin);
  const estRouteInvite = ROUTES_INVITES.includes(chemin);

  if (estProtege && !estConnecte) {
    const url = new URL("/connexion", requete.url);
    url.searchParams.set("suivant", chemin);
    return NextResponse.redirect(url);
  }

  if (estRouteInvite && estConnecte) {
    return NextResponse.redirect(new URL("/", requete.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|logo.svg|uploads).*)"],
};
```

---

## 11. Les API routes (backend)

### 11.1 Créer les dossiers

```bash
mkdir -p src/app/api/auth/inscription
mkdir -p src/app/api/auth/connexion
mkdir -p src/app/api/auth/deconnexion
mkdir -p src/app/api/auth/me
mkdir -p src/app/api/posts
```

### 11.2 `src/app/api/auth/inscription/route.ts`

```ts
// ============================================================================
//  API : /api/auth/inscription — POST crée un compte + connecte
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashMotDePasse, creerJeton, definirCookieAuth } from "@/lib/auth";
import type { ReponseApi, UtilisateurPublic } from "@/types";

function calculerInitiales(prenoms: string, nom?: string | null): string {
  const parties = [prenoms, nom].filter(Boolean).join(" ").trim().split(/\s+/);
  return parties.slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join("") || "??";
}

export async function POST(requete: Request) {
  try {
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Corps de requête invalide" },
        { status: 400 }
      );
    }

    const { email, pseudo, prenoms, nom, motDePasse } = corps as {
      email?: string; pseudo?: string; prenoms?: string; nom?: string; motDePasse?: string;
    };

    const erreurs: Record<string, string> = {};
    if (!email || !email.includes("@")) erreurs.email = "Email invalide";
    if (!pseudo || pseudo.length < 3) erreurs.pseudo = "Le pseudo doit faire au moins 3 caractères";
    else if (!/^[a-zA-Z0-9_]+$/.test(pseudo)) erreurs.pseudo = "Le pseudo ne peut contenir que lettres, chiffres et _";
    if (!prenoms || prenoms.trim().length < 2) erreurs.prenoms = "Le prénom est requis";
    if (!motDePasse || motDePasse.length < 6) erreurs.motDePasse = "Le mot de passe doit faire au moins 6 caractères";

    if (Object.keys(erreurs).length > 0) {
      return NextResponse.json<ReponseApi>({ ok: false, erreurs }, { status: 400 });
    }

    const existant = await db.utilisateur.findFirst({
      where: { OR: [{ email: email! }, { pseudo: pseudo! }] },
      select: { email: true, pseudo: true },
    });

    if (existant) {
      const erreurs2: Record<string, string> = {};
      if (existant.email === email) erreurs2.email = "Cet email est déjà utilisé";
      if (existant.pseudo === pseudo) erreurs2.pseudo = "Ce pseudo est déjà pris";
      return NextResponse.json<ReponseApi>({ ok: false, erreurs: erreurs2 }, { status: 400 });
    }

    const motDePasseHashe = await hashMotDePasse(motDePasse!);

    const nouvelUtilisateur = await db.utilisateur.create({
      data: {
        email: email!.toLowerCase(),
        pseudo: pseudo!,
        prenoms: prenoms!.trim(),
        nom: nom?.trim() || null,
        motDePasse: motDePasseHashe,
        initiales: calculerInitiales(prenoms!, nom),
      },
    });

    const jeton = creerJeton({ id: nouvelUtilisateur.id, pseudo: nouvelUtilisateur.pseudo });

    const reponse = NextResponse.json<ReponseApi<{ utilisateur: UtilisateurPublic }>>(
      {
        ok: true,
        message: "Compte créé avec succès",
        donnees: {
          utilisateur: {
            id: nouvelUtilisateur.id,
            email: nouvelUtilisateur.email,
            pseudo: nouvelUtilisateur.pseudo,
            prenoms: nouvelUtilisateur.prenoms,
            nom: nouvelUtilisateur.nom,
            imageProfil: nouvelUtilisateur.imageProfil,
            couleur: nouvelUtilisateur.couleur,
            initiales: nouvelUtilisateur.initiales,
            bio: nouvelUtilisateur.bio,
            createdAt: nouvelUtilisateur.createdAt.toISOString(),
          },
        },
      },
      { status: 200 }
    );

    await definirCookieAuth(reponse, jeton);
    return reponse;
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur inscription:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur lors de l'inscription" },
      { status: 500 }
    );
  }
}
```

### 11.3 `src/app/api/auth/connexion/route.ts`

```ts
// ============================================================================
//  API : /api/auth/connexion — POST connecte (email OU pseudo)
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifierMotDePasse, creerJeton, definirCookieAuth } from "@/lib/auth";
import type { ReponseApi, UtilisateurPublic } from "@/types";

export async function POST(requete: Request) {
  try {
    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Corps de requête invalide" },
        { status: 400 }
      );
    }

    const { identifiant, motDePasse } = corps as { identifiant?: string; motDePasse?: string };

    if (!identifiant || !motDePasse) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Identifiant et mot de passe requis" },
        { status: 400 }
      );
    }

    const utilisateur = await db.utilisateur.findFirst({
      where: { OR: [{ email: identifiant.toLowerCase() }, { pseudo: identifiant }] },
    });

    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Identifiants invalides" },
        { status: 401 }
      );
    }

    const motDePasseOk = await verifierMotDePasse(motDePasse, utilisateur.motDePasse);
    if (!motDePasseOk) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Identifiants invalides" },
        { status: 401 }
      );
    }

    const jeton = creerJeton({ id: utilisateur.id, pseudo: utilisateur.pseudo });

    const reponse = NextResponse.json<ReponseApi<{ utilisateur: UtilisateurPublic }>>(
      {
        ok: true,
        message: "Connexion réussie",
        donnees: {
          utilisateur: {
            id: utilisateur.id,
            email: utilisateur.email,
            pseudo: utilisateur.pseudo,
            prenoms: utilisateur.prenoms,
            nom: utilisateur.nom,
            imageProfil: utilisateur.imageProfil,
            couleur: utilisateur.couleur,
            initiales: utilisateur.initiales,
            bio: utilisateur.bio,
            createdAt: utilisateur.createdAt.toISOString(),
          },
        },
      },
      { status: 200 }
    );

    await definirCookieAuth(reponse, jeton);
    return reponse;
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur connexion:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur serveur lors de la connexion" },
      { status: 500 }
    );
  }
}
```

### 11.4 `src/app/api/auth/deconnexion/route.ts`

```ts
// ============================================================================
//  API : /api/auth/deconnexion — POST déconnecte
// ============================================================================

import { NextResponse } from "next/server";
import { supprimerCookieAuth } from "@/lib/auth";
import type { ReponseApi } from "@/types";

export async function POST() {
  const reponse = NextResponse.json<ReponseApi>(
    { ok: true, message: "Déconnexion réussie" },
    { status: 200 }
  );
  await supprimerCookieAuth(reponse);
  return reponse;
}
```

### 11.5 `src/app/api/auth/me/route.ts`

```ts
// ============================================================================
//  API : /api/auth/me — GET renvoie l'utilisateur courant
// ============================================================================

import { NextResponse } from "next/server";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi, UtilisateurPublic } from "@/types";

export async function GET() {
  const utilisateur = await obtenirUtilisateurCourant();

  if (!utilisateur) {
    return NextResponse.json<ReponseApi<{ utilisateur: null }>>(
      { ok: true, donnees: { utilisateur: null } },
      { status: 200 }
    );
  }

  const utilisateurPublic: UtilisateurPublic = {
    id: utilisateur.id,
    email: utilisateur.email,
    pseudo: utilisateur.pseudo,
    prenoms: utilisateur.prenoms,
    nom: utilisateur.nom,
    imageProfil: utilisateur.imageProfil,
    couleur: utilisateur.couleur,
    initiales: utilisateur.initiales,
    bio: utilisateur.bio,
    createdAt: utilisateur.createdAt.toISOString(),
  };

  return NextResponse.json<ReponseApi<{ utilisateur: UtilisateurPublic }>>(
    { ok: true, donnees: { utilisateur: utilisateurPublic } },
    { status: 200 }
  );
}
```

### 11.6 `src/app/api/posts/route.ts`

```ts
// ============================================================================
//  API : /api/posts
//  GET  : liste paginée des posts (feed)
//  POST : crée un nouveau post (texte uniquement pour le MVP)
// ============================================================================

import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import type { ReponseApi, PostAvecAuteur, UtilisateurPublic } from "@/types";

// GET /api/posts?page=1&limite=10
export async function GET(requete: Request) {
  try {
    const url = new URL(requete.url);
    const page = Math.max(1, Number(url.searchParams.get("page") ?? "1"));
    const limite = Math.min(50, Math.max(1, Number(url.searchParams.get("limite") ?? "10")));
    const aSkipper = (page - 1) * limite;

    const posts = await db.post.findMany({
      orderBy: { createdAt: "desc" },
      skip: aSkipper,
      take: limite,
      include: {
        auteur: {
          select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true },
        },
        medias: { orderBy: { ordre: "asc" } },
      },
    });

    const postsSerialises: PostAvecAuteur[] = posts.map((p) => ({
      id: p.id,
      contenu: p.contenu,
      createdAt: p.createdAt.toISOString(),
      updatedAt: p.updatedAt.toISOString(),
      auteur: {
        id: p.auteur.id, email: "", pseudo: p.auteur.pseudo, prenoms: p.auteur.prenoms,
        nom: p.auteur.nom, imageProfil: p.auteur.imageProfil, couleur: p.auteur.couleur,
        initiales: p.auteur.initiales, bio: null, createdAt: p.createdAt.toISOString(),
      },
      medias: p.medias.map((m) => ({
        id: m.id, url: m.url, ordre: m.ordre, largeur: m.largeur, hauteur: m.hauteur,
      })),
    }));

    const total = await db.post.count();

    return NextResponse.json<ReponseApi<{ posts: PostAvecAuteur[]; total: number }>>(
      { ok: true, donnees: { posts: postsSerialises, total } },
      { status: 200 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur GET /api/posts:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur lors de la récupération des posts" },
      { status: 500 }
    );
  }
}

// POST /api/posts — corps : { contenu: string }
export async function POST(requete: Request) {
  try {
    const utilisateur = await obtenirUtilisateurCourant();
    if (!utilisateur) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Tu dois être connecté pour publier" },
        { status: 401 }
      );
    }

    const corps = await requete.json().catch(() => null);
    if (!corps) {
      return NextResponse.json<ReponseApi>(
        { ok: false, message: "Corps de requête invalide" },
        { status: 400 }
      );
    }

    const { contenu } = corps as { contenu?: string };

    if (!contenu || contenu.trim().length === 0) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { contenu: "Le contenu ne peut pas être vide" } },
        { status: 400 }
      );
    }
    if (contenu.length > 500) {
      return NextResponse.json<ReponseApi>(
        { ok: false, erreurs: { contenu: "Le contenu ne peut pas dépasser 500 caractères" } },
        { status: 400 }
      );
    }

    const nouveauPost = await db.post.create({
      data: { contenu: contenu.trim(), auteurId: utilisateur.id },
      include: {
        auteur: {
          select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true },
        },
        medias: true,
      },
    });

    const utilisateurPublic: UtilisateurPublic = {
      id: utilisateur.id,
      email: utilisateur.email,
      pseudo: utilisateur.pseudo,
      prenoms: utilisateur.prenoms,
      nom: utilisateur.nom,
      imageProfil: utilisateur.imageProfil,
      couleur: utilisateur.couleur,
      initiales: utilisateur.initiales,
      bio: utilisateur.bio,
      createdAt: utilisateur.createdAt.toISOString(),
    };

    const postSerialise: PostAvecAuteur = {
      id: nouveauPost.id,
      contenu: nouveauPost.contenu,
      createdAt: nouveauPost.createdAt.toISOString(),
      updatedAt: nouveauPost.updatedAt.toISOString(),
      auteur: utilisateurPublic,
      medias: nouveauPost.medias.map((m) => ({
        id: m.id, url: m.url, ordre: m.ordre, largeur: m.largeur, hauteur: m.hauteur,
      })),
    };

    return NextResponse.json<ReponseApi<{ post: PostAvecAuteur }>>(
      { ok: true, message: "Post publié", donnees: { post: postSerialise } },
      { status: 201 }
    );
  } catch (erreur) {
    console.error("[Wakhtâane] Erreur POST /api/posts:", erreur);
    return NextResponse.json<ReponseApi>(
      { ok: false, message: "Erreur lors de la création du post" },
      { status: 500 }
    );
  }
}
```

---

## 12. Les composants (frontend)

### 12.1 Créer les dossiers

```bash
mkdir -p src/components/layout
mkdir -p src/components/auth
mkdir -p src/components/posts
```

### 12.2 `src/components/fournisseur-theme.tsx`

```tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

type FournisseurThemeProps = ComponentProps<typeof NextThemesProvider>;

export function FournisseurTheme({ children, ...props }: FournisseurThemeProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

### 12.3 `src/components/layout/logo.tsx`

```tsx
// ============================================================================
//  COMPOSANT : Logo — icône Radio + texte « Wakht / âane »
// ============================================================================

import { Radio } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  taille?: "sm" | "md" | "lg";
  avecTexte?: boolean;
  className?: string;
}

const TAILLES = {
  sm: { icone: "h-5 w-5", conteneur: "h-8 w-8", texte: "text-base font-bold" },
  md: { icone: "h-6 w-6", conteneur: "h-10 w-10", texte: "text-lg font-bold" },
  lg: { icone: "h-10 w-10", conteneur: "h-16 w-16", texte: "text-2xl font-bold" },
} as const;

export function Logo({ taille = "md", avecTexte = true, className }: LogoProps) {
  const t = TAILLES[taille];
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full text-white shadow-sm",
          "bg-gradient-to-br from-primary to-amber-500",
          t.conteneur
        )}
        aria-hidden="true"
      >
        <Radio className={t.icone} />
      </div>
      {avecTexte && (
        <span className={cn("tracking-tight", t.texte)}>
          <span className="text-primary">Wakht</span>
          <span className="text-amber-500">âane</span>
        </span>
      )}
    </div>
  );
}
```

### 12.4 `src/components/layout/bouton-theme.tsx`

```tsx
// ============================================================================
//  COMPOSANT : BoutonTheme — toggle clair / sombre / système
// ============================================================================

"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, MonitorSmartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BoutonTheme() {
  const { theme, setTheme } = useTheme();
  const [estMonte, setEstMonte] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- pattern requis par next-themes
  useEffect(() => setEstMonte(true), []);

  const cycle = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  const Icone = theme === "light" ? Sun : theme === "dark" ? Moon : MonitorSmartphone;
  const label = theme === "light" ? "Mode clair" : theme === "dark" ? "Mode sombre" : "Mode système";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={cycle}
      aria-label={`Thème actuel : ${label}. Cliquer pour changer.`}
      title={label}
      className="rounded-full"
    >
      {estMonte ? <Icone className="h-5 w-5" /> : <Sun className="h-5 w-5 opacity-0" />}
    </Button>
  );
}
```

### 12.5 `src/components/layout/barre-haute.tsx`

```tsx
// ============================================================================
//  COMPOSANT : BarreHaute — barre supérieure de l'app
// ============================================================================

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, Plus, LogOut, User as UserIcon, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/layout/logo";
import { BoutonTheme } from "@/components/layout/bouton-theme";
import type { UtilisateurPublic } from "@/types";
import { toast } from "sonner";

interface BarreHauteProps {
  utilisateur: UtilisateurPublic;
}

export function BarreHaute({ utilisateur }: BarreHauteProps) {
  const router = useRouter();
  const [menuOuvert, setMenuOuvert] = useState(false);

  async function gererDeconnexion() {
    try {
      await fetch("/api/auth/deconnexion", { method: "POST", credentials: "include" });
      toast.success("Tu es déconnecté");
      router.push("/connexion");
      router.refresh();
    } catch {
      toast.error("Erreur lors de la déconnexion");
    }
  }

  const couleurAvatar = utilisateur.couleur ?? "#0d9488";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="flex items-center gap-2 px-3 sm:px-4 h-14">
        <Sheet open={menuOuvert} onOpenChange={setMenuOuvert}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Ouvrir le menu" className="shrink-0">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <Logo taille="sm" avecTexte={false} />
                <span>
                  <span className="text-primary">Wakht</span>
                  <span className="text-amber-500">âane</span>
                </span>
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-6 space-y-1">
              <Button variant="ghost" className="w-full justify-start" onClick={() => setMenuOuvert(false)} asChild>
                <Link href="/"><UserIcon className="h-4 w-4 mr-2" />Fil d&apos;actualité</Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start" onClick={() => { setMenuOuvert(false); toast.info("Paramètres — à venir"); }}>
                <Settings className="h-4 w-4 mr-2" />Paramètres
              </Button>
              <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive" onClick={() => { setMenuOuvert(false); gererDeconnexion(); }}>
                <LogOut className="h-4 w-4 mr-2" />Déconnexion
              </Button>
            </nav>
          </SheetContent>
        </Sheet>

        <Logo taille="sm" className="hidden xs:flex" />

        <div className="flex-1 max-w-md mx-auto hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              placeholder="Rechercher..."
              className="pl-9 bg-secondary/50 border-transparent focus-visible:border-border"
              onChange={(e) => { void e.target.value; }}
            />
          </div>
        </div>

        <div className="flex-1 md:hidden" />

        <div className="flex items-center gap-1">
          <BoutonTheme />
          <Button
            size="icon"
            onClick={() => {
              if (typeof window !== "undefined") {
                window.scrollTo({ top: 0, behavior: "smooth" });
                toast.info("Écris ta publication en haut du fil 👆");
              }
            }}
            aria-label="Créer une publication"
            className="rounded-full bg-primary hover:bg-primary/90"
          >
            <Plus className="h-5 w-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-1 rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2" aria-label="Menu utilisateur">
                <Avatar className="h-9 w-9 border-2 border-background">
                  <AvatarFallback style={{ backgroundColor: couleurAvatar }} className="text-white font-medium">
                    {utilisateur.initiales}
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="flex flex-col gap-1">
                <span className="font-medium">{utilisateur.prenoms} {utilisateur.nom}</span>
                <span className="text-xs text-muted-foreground font-normal">@{utilisateur.pseudo}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => toast.info("Profil — à venir")}>
                <UserIcon className="h-4 w-4 mr-2" />Mon profil
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast.info("Paramètres — à venir")}>
                <Settings className="h-4 w-4 mr-2" />Paramètres
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={gererDeconnexion} className="text-destructive focus:text-destructive">
                <LogOut className="h-4 w-4 mr-2" />Déconnexion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
```

### 12.6 `src/components/auth/formulaire-inscription.tsx`

```tsx
// ============================================================================
//  COMPOSANT : FormulaireInscription
// ============================================================================

"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/layout/logo";
import { Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export function FormulaireInscription() {
  const router = useRouter();
  const params = useSearchParams();
  const [prenoms, setPrenoms] = useState("");
  const [nom, setNom] = useState("");
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const redirection = params.get("suivant") || "/";

  async function gererSoumission(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnCours(true);
    setErreurs({});

    try {
      const reponse = await fetch("/api/auth/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ prenoms, nom: nom || undefined, pseudo, email, motDePasse }),
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        if (donnees.erreurs) setErreurs(donnees.erreurs);
        else toast.error(donnees.message ?? "Erreur lors de l'inscription");
        return;
      }

      toast.success(`Bienvenue ${donnees.donnees.utilisateur.prenoms} !`);
      router.push(redirection);
      router.refresh();
    } catch {
      toast.error("Impossible de contacter le serveur. Réessaie plus tard.");
    } finally {
      setEnCours(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-sm">
      <CardHeader className="space-y-3 text-center">
        <Logo taille="lg" avecTexte={false} className="justify-center" />
        <div>
          <CardTitle className="text-2xl">Créer un compte</CardTitle>
          <CardDescription className="mt-1">Rejoins Wakhtâane pour partager tes publications</CardDescription>
        </div>
      </CardHeader>

      <form onSubmit={gererSoumission}>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="prenoms">Prénom(s) *</Label>
              <Input id="prenoms" value={prenoms} onChange={(e) => setPrenoms(e.target.value)} placeholder="Awa" disabled={enCours} required autoComplete="given-name" />
              {erreurs.prenoms && (<p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {erreurs.prenoms}</p>)}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="nom">Nom</Label>
              <Input id="nom" value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Diop" disabled={enCours} autoComplete="family-name" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="pseudo">Pseudo *</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
              <Input id="pseudo" value={pseudo} onChange={(e) => setPseudo(e.target.value)} placeholder="awa_diop" disabled={enCours} required className="pl-7" autoComplete="username" />
            </div>
            {erreurs.pseudo && (<p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {erreurs.pseudo}</p>)}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="awa@example.com" disabled={enCours} required autoComplete="email" />
            {erreurs.email && (<p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {erreurs.email}</p>)}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="motDePasse">Mot de passe *</Label>
            <Input id="motDePasse" type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} placeholder="Au moins 6 caractères" disabled={enCours} required autoComplete="new-password" minLength={6} />
            {erreurs.motDePasse && (<p className="text-xs text-destructive flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {erreurs.motDePasse}</p>)}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button type="submit" className="w-full" disabled={enCours}>
            {enCours ? (<><Loader2 className="h-4 w-4 mr-2 animate-spin" />Création en cours...</>) : ("Créer mon compte")}
          </Button>
          <p className="text-sm text-muted-foreground text-center">
            Déjà un compte ? <Link href="/connexion" className="text-primary font-medium hover:underline">Se connecter</Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
```

### 12.7 `src/components/auth/formulaire-connexion.tsx`

```tsx
// ============================================================================
//  COMPOSANT : FormulaireConnexion
// ============================================================================

"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/layout/logo";
import { Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export function FormulaireConnexion() {
  const router = useRouter();
  const params = useSearchParams();
  const [identifiant, setIdentifiant] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const redirection = params.get("suivant") || "/";

  async function gererSoumission(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnCours(true);
    setErreur(null);

    try {
      const reponse = await fetch("/api/auth/connexion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ identifiant, motDePasse }),
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        setErreur(donnees.message ?? "Erreur de connexion");
        return;
      }

      toast.success(`Bon retour ${donnees.donnees.utilisateur.prenoms} !`);
      router.push(redirection);
      router.refresh();
    } catch {
      setErreur("Impossible de contacter le serveur. Réessaie plus tard.");
    } finally {
      setEnCours(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-sm">
      <CardHeader className="space-y-3 text-center">
        <Logo taille="lg" avecTexte={false} className="justify-center" />
        <div>
          <CardTitle className="text-2xl">Connexion</CardTitle>
          <CardDescription className="mt-1">Connecte-toi pour voir et publier sur Wakhtâane</CardDescription>
        </div>
      </CardHeader>

      <form onSubmit={gererSoumission}>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="identifiant">Email ou pseudo</Label>
            <Input id="identifiant" value={identifiant} onChange={(e) => setIdentifiant(e.target.value)} placeholder="awa@example.com ou @awa_diop" disabled={enCours} required autoComplete="username" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="motDePasse">Mot de passe</Label>
            <Input id="motDePasse" type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} placeholder="••••••••" disabled={enCours} required autoComplete="current-password" />
          </div>
          {erreur && (
            <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/10 text-destructive text-sm">
              <AlertCircle className="h-4 w-4 shrink-0" /><span>{erreur}</span>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button type="submit" className="w-full" disabled={enCours}>
            {enCours ? (<><Loader2 className="h-4 w-4 mr-2 animate-spin" />Connexion...</>) : ("Se connecter")}
          </Button>
          <p className="text-sm text-muted-foreground text-center">
            Pas encore de compte ? <Link href="/inscription" className="text-primary font-medium hover:underline">S&apos;inscrire</Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
```

### 12.8 `src/components/posts/composeur-post.tsx`

```tsx
// ============================================================================
//  COMPOSANT : ComposeurPost — zone de saisie pour créer un post
// ============================================================================

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Loader2, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

const MAX_CARACTERES = 500;

interface ComposeurPostProps {
  utilisateur: UtilisateurPublic;
  onPostCree: (post: PostAvecAuteur) => void;
}

export function ComposeurPost({ utilisateur, onPostCree }: ComposeurPostProps) {
  const [contenu, setContenu] = useState("");
  const [enCours, setEnCours] = useState(false);
  const peutPublier = contenu.trim().length > 0 && contenu.length <= MAX_CARACTERES && !enCours;

  async function gererPublication() {
    if (!peutPublier) return;
    setEnCours(true);

    try {
      const reponse = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ contenu }),
      });
      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        if (donnees.erreurs?.contenu) toast.error(donnees.erreurs.contenu);
        else toast.error(donnees.message ?? "Erreur lors de la publication");
        return;
      }

      onPostCree(donnees.donnees.post);
      setContenu("");
      toast.success("Publication réussie !");
    } catch {
      toast.error("Impossible de contacter le serveur");
    } finally {
      setEnCours(false);
    }
  }

  const restant = MAX_CARACTERES - contenu.length;
  const couleurCompteur = restant < 0 ? "text-destructive" : restant < 50 ? "text-amber-500" : "text-muted-foreground";

  return (
    <div className="border-b border-border p-4 bg-card">
      <div className="flex gap-3">
        <Avatar className="h-11 w-11 shrink-0">
          <AvatarFallback style={{ backgroundColor: utilisateur.couleur }} className="text-white font-medium">
            {utilisateur.initiales}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0 space-y-3">
          <Textarea
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            placeholder="Quoi de neuf ?"
            disabled={enCours}
            maxLength={MAX_CARACTERES + 50}
            className="min-h-[100px] resize-none border-0 bg-transparent focus-visible:ring-0 text-lg placeholder:text-muted-foreground/60 px-0"
          />

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/50">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" disabled className="h-9 w-9 rounded-full text-primary opacity-50 cursor-not-allowed" title="Upload d'images — à venir" aria-label="Ajouter une image (à venir)">
                <ImageIcon className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <span className={`text-sm tabular-nums ${couleurCompteur}`}>{restant}</span>
              <Button onClick={gererPublication} disabled={!peutPublier} className="rounded-full px-5">
                {enCours ? (<><Loader2 className="h-4 w-4 mr-2 animate-spin" />Publication...</>) : ("Publier")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### 12.9 `src/components/posts/carte-post.tsx`

```tsx
// ============================================================================
//  COMPOSANT : CartePost — affiche UN post dans le feed (style X/Twitter)
// ============================================================================

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, MessageCircle, Repeat2, BarChart3, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PostAvecAuteur } from "@/types";

function formaterDateRelative(dateIso: string): string {
  const date = new Date(dateIso);
  const maintenant = new Date();
  const diffMs = maintenant.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHeure = Math.floor(diffMin / 60);
  const diffJour = Math.floor(diffHeure / 24);

  if (diffSec < 60) return "à l'instant";
  if (diffMin < 60) return `il y a ${diffMin} min`;
  if (diffHeure < 24) return `il y a ${diffHeure} h`;
  if (diffJour < 7) return `il y a ${diffJour} j`;
  return date.toLocaleDateString("fr-FR", {
    day: "numeric", month: "short",
    year: date.getFullYear() !== maintenant.getFullYear() ? "numeric" : undefined,
  });
}

interface CartePostProps {
  post: PostAvecAuteur;
}

export function CartePost({ post }: CartePostProps) {
  const auteur = post.auteur;
  const nomComplet = [auteur.prenoms, auteur.nom].filter(Boolean).join(" ") || auteur.pseudo;

  return (
    <article className="border-b border-border p-4 hover:bg-secondary/30 transition-colors">
      <div className="flex gap-3">
        <Avatar className="h-11 w-11 shrink-0">
          <AvatarFallback style={{ backgroundColor: auteur.couleur }} className="text-white font-medium">
            {auteur.initiales}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 text-sm">
            <span className="font-semibold text-foreground hover:underline cursor-pointer truncate">{nomComplet}</span>
            <span className="text-muted-foreground truncate">@{auteur.pseudo}</span>
            <span className="text-muted-foreground">·</span>
            <time dateTime={post.createdAt} className="text-muted-foreground hover:underline cursor-pointer whitespace-nowrap" title={new Date(post.createdAt).toLocaleString("fr-FR")}>
              {formaterDateRelative(post.createdAt)}
            </time>
            <div className="ml-auto">
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground hover:text-foreground" aria-label="Plus d'options">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mt-1 text-[15px] leading-relaxed whitespace-pre-wrap break-words">
            {post.contenu}
          </div>

          {post.medias.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl overflow-hidden">
              {post.medias.map((m) => (
                <img key={m.id} src={m.url} alt="Média du post" className="w-full h-full object-cover aspect-square" />
              ))}
            </div>
          )}

          <div className="mt-3 flex items-center justify-between max-w-md text-muted-foreground">
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 px-2" aria-label="Commenter">
              <MessageCircle className="h-4 w-4" /><span className="text-xs tabular-nums">0</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-green-500 hover:bg-green-500/10 px-2" aria-label="Repartager">
              <Repeat2 className="h-4 w-4" /><span className="text-xs tabular-nums">0</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 px-2" aria-label="Aimer">
              <Heart className="h-4 w-4" /><span className="text-xs tabular-nums">0</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 px-2" aria-label="Vues">
              <BarChart3 className="h-4 w-4" /><span className="text-xs tabular-nums">0</span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
```

### 12.10 `src/components/posts/feed.tsx`

```tsx
// ============================================================================
//  COMPOSANT : Feed — fil d'actualité (composeur + liste des posts)
// ============================================================================

"use client";

import { useState } from "react";
import { ComposeurPost } from "@/components/posts/composeur-post";
import { CartePost } from "@/components/posts/carte-post";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, Inbox } from "lucide-react";
import { toast } from "sonner";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";

interface FeedProps {
  utilisateur: UtilisateurPublic;
  postsInitiaux: PostAvecAuteur[];
  totalInit: number;
}

export function Feed({ utilisateur, postsInitiaux, totalInit }: FeedProps) {
  const [posts, setPosts] = useState<PostAvecAuteur[]>(postsInitiaux);
  const [enCours, setEnCours] = useState(false);
  const [total, setTotal] = useState(totalInit);

  function gererPostCree(nouveauPost: PostAvecAuteur) {
    setPosts((ancien) => [nouveauPost, ...ancien]);
    setTotal((t) => t + 1);
  }

  async function actualiser() {
    setEnCours(true);
    try {
      const reponse = await fetch("/api/posts?limite=20", { credentials: "include" });
      const donnees = await reponse.json();
      if (donnees.ok) {
        setPosts(donnees.donnees.posts);
        setTotal(donnees.donnees.total);
        toast.success("Feed actualisé");
      } else {
        toast.error("Impossible d'actualiser");
      }
    } catch {
      toast.error("Erreur réseau");
    } finally {
      setEnCours(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-14 z-30 backdrop-blur bg-background/80 border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold">Fil d&apos;actualité</h1>
          <Button variant="ghost" size="sm" onClick={actualiser} disabled={enCours} className="gap-1.5">
            {enCours ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            <span className="hidden sm:inline">Actualiser</span>
          </Button>
        </div>
      </div>

      <ComposeurPost utilisateur={utilisateur} onPostCree={gererPostCree} />

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
          <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Inbox className="h-8 w-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold mb-1">Aucune publication pour l&apos;instant</h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Sois le premier à partager quelque chose ! Utilise la zone ci-dessus pour écrire ta première publication.
          </p>
        </div>
      ) : (
        <div>
          {posts.map((post) => (<CartePost key={post.id} post={post} />))}
          <div className="py-8 text-center text-sm text-muted-foreground">
            {total} publication{total > 1 ? "s" : ""} au total
          </div>
        </div>
      )}
    </div>
  );
}
```

---

## 13. Les pages

### 13.1 Remplacer `src/app/page.tsx`

```tsx
// ============================================================================
//  PAGE : / (feed principal — page d'accueil, protégée par proxy)
// ============================================================================

import { redirect } from "next/navigation";
import { obtenirUtilisateurCourant } from "@/lib/auth";
import { db } from "@/lib/db";
import { BarreHaute } from "@/components/layout/barre-haute";
import { Feed } from "@/components/posts/feed";
import type { PostAvecAuteur } from "@/types";

export default async function PageFeed() {
  const utilisateur = await obtenirUtilisateurCourant();
  if (!utilisateur) redirect("/connexion");

  const posts = await db.post.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
    include: {
      auteur: { select: { id: true, pseudo: true, prenoms: true, nom: true, couleur: true, initiales: true, imageProfil: true } },
      medias: { orderBy: { ordre: "asc" } },
    },
  });

  const total = await db.post.count();

  const postsSerialises: PostAvecAuteur[] = posts.map((p) => ({
    id: p.id,
    contenu: p.contenu,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
    auteur: {
      id: p.auteur.id, email: "", pseudo: p.auteur.pseudo, prenoms: p.auteur.prenoms,
      nom: p.auteur.nom, imageProfil: p.auteur.imageProfil, couleur: p.auteur.couleur,
      initiales: p.auteur.initiales, bio: null, createdAt: p.createdAt.toISOString(),
    },
    medias: p.medias.map((m) => ({ id: m.id, url: m.url, ordre: m.ordre, largeur: m.largeur, hauteur: m.hauteur })),
  }));

  const utilisateurPublic = {
    id: utilisateur.id, email: utilisateur.email, pseudo: utilisateur.pseudo,
    prenoms: utilisateur.prenoms, nom: utilisateur.nom, imageProfil: utilisateur.imageProfil,
    couleur: utilisateur.couleur, initiales: utilisateur.initiales, bio: utilisateur.bio,
    createdAt: utilisateur.createdAt.toISOString(),
  };

  return (
    <div className="min-h-screen bg-background">
      <BarreHaute utilisateur={utilisateurPublic} />
      <main className="mx-auto max-w-2xl border-x border-border min-h-screen">
        <Feed utilisateur={utilisateurPublic} postsInitiaux={postsSerialises} totalInit={total} />
      </main>
    </div>
  );
}
```

### 13.2 Créer `src/app/connexion/page.tsx`

```bash
mkdir -p src/app/connexion
```

Puis crée `src/app/connexion/page.tsx` :

```tsx
// ============================================================================
//  PAGE : /connexion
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
```

### 13.3 Créer `src/app/inscription/page.tsx`

```bash
mkdir -p src/app/inscription
```

Puis crée `src/app/inscription/page.tsx` :

```tsx
// ============================================================================
//  PAGE : /inscription
// ============================================================================

import { FormulaireInscription } from "@/components/auth/formulaire-inscription";
import { Logo } from "@/components/layout/logo";
import { BoutonTheme } from "@/components/layout/bouton-theme";

export default function PageInscription() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-background to-secondary/30">
      <header className="flex items-center justify-between p-4">
        <Logo taille="sm" />
        <BoutonTheme />
      </header>
      <div className="flex-1 flex items-center justify-center p-4">
        <FormulaireInscription />
      </div>
    </main>
  );
}
```

---

## 14. Initialiser la base de données

```bash
bun run db:push
```

Tu dois voir :
```
🚀  Your database is now in sync with your Prisma schema. Done in 13ms
✔ Generated Prisma Client (v6.19.2)
```

Cela crée le fichier `db/custom.db` (ta base SQLite) avec les tables `Utilisateur`, `Post`, `Media`.

---

## 15. Démarrer et tester

### 15.1 Lancer le serveur de dev

```bash
bun run dev
```

Ouvre http://localhost:3000 → tu dois être redirigé vers `/connexion`.

### 15.2 Parcours de test

1. Clique sur **« S'inscrire »**
2. Remplis : prénom `Awa`, nom `Diop`, pseudo `awa_diop`, email `awa@example.com`, mot de passe `monpassword123`
3. Clique sur **« Créer mon compte »**
4. Tu es redirigé vers le feed (page `/`)
5. Tape un message dans **« Quoi de neuf ? »** → clique sur **« Publier »**
6. Ton post apparaît en tête du fil !
7. Clique sur l'icône 🌙 → change de thème (clair → sombre → système)
8. Clique sur ton avatar → **Déconnexion**
9. Reconnecte-toi avec `awa_diop` + `monpassword123`

---

## 16. Vérification finale

### 16.1 Lint

```bash
bun run lint
```

Doit afficher sans erreur :
```
$ eslint .
```

### 16.2 Voir la base de données

```bash
bunx prisma studio
```

Ouvre http://localhost:5555 → tu peux voir les tables `Utilisateur` et `Post` avec les données.

---

## 🎉 Tu as terminé !

Tu as maintenant un projet **Wakhtâane** fonctionnel avec :
- ✅ Inscription / connexion / déconnexion (JWT + cookie httpOnly)
- ✅ Page feed protégée
- ✅ Composition de posts (texte, max 500 caractères)
- ✅ Liste des posts triés par date
- ✅ Mode clair / sombre / système
- ✅ Interface responsive (mobile + desktop)
- ✅ Barre haute avec menu, logo, recherche, avatar

### Prochaines étapes possibles

- **Étape 2** : Upload d'images dans les posts
- **Étape 3** : Likes + commentaires
- **Étape 4** : Page profil utilisateur
- **Étape 5** : Follow / unfollow
- **Étape 6** : Préparation déploiement Netlify (Supabase + Cloudinary)

### Fichiers à consulter

- **`CARTOGRAPHIE.md`** — carte visuelle de comment tous les fichiers sont reliés
- **`worklog.md`** — journal de bord à mettre à jour à chaque session

---

## Aide-mémoire des commandes

```bash
bun install              # installer les dépendances
bun run dev              # démarrer le serveur dev (localhost:3000)
bun run lint             # vérifier le code
bun run db:push          # appliquer le schéma Prisma
bunx prisma studio       # interface BDD (localhost:5555)

# En cas de souci
rm -rf .next             # vider le cache Next
rm db/custom.db          # reset BDD dev (puis bun run db:push)
```
