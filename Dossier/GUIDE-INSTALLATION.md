# Guide d'installation — Wakhtâane (publications/actus)

> Application sociale de publications dans le style X/Twitter + Facebook.
> Stack : Next.js 16 + TypeScript + Tailwind CSS 4 + shadcn/ui + Prisma (SQLite en dev).

---

## Sommaire

1. [Prérequis](#1-prérequis)
2. [Installation locale (de A à Z)](#2-installation-locale-de-a-à-z)
3. [Démarrer le serveur de dev](#3-démarrer-le-serveur-de-dev)
4. [Tester l'app](#4-tester-lapp)
5. [Structure du projet](#5-structure-du-projet)
6. [Architecture du code](#6-architecture-du-code)
7. [Base de données (Prisma)](#7-base-de-données-prisma)
8. [Authentification (JWT)](#8-authentification-jwt)
9. [Variables d'environnement](#9-variables-denvironnement)
10. [Prochaines étapes](#10-prochaines-étapes)
11. [Déploiement sur Netlify](#11-déploiement-sur-netlify)
12. [Dépannage](#12-dépannage)

> 📌 **À lire aussi** : `CARTOGRAPHIE.md` — une carte visuelle de comment tous les fichiers sont reliés entre eux.
> ⚙️ **Toutes les commandes utilisent `bun`** (pas npm). Bun est plus rapide et c'est lui qu'on utilise dans tout ce guide.

---

## 1. Prérequis

Avant de commencer, tu dois avoir installé sur ta machine :

| Outil | Version min | Vérifier | Lien d'installation |
|-------|------------|----------|---------------------|
| **Node.js** | 20+ | `node --version` | https://nodejs.org/ |
| **Bun** | 1.1+ | `bun --version` | https://bun.sh/ |
| **Git** | 2.30+ | `git --version` | https://git-scm.com/ |

### Installer Bun (si tu ne l'as pas)

**Sur macOS / Linux / WSL :**
```bash
curl -fsSL https://bun.sh/install | bash
```

**Sur Windows (PowerShell) :**
```powershell
irm bun.sh/install.ps1 | iex
```

Après l'installation, ferme et rouvre ton terminal, puis vérifie :
```bash
bun --version   # doit afficher quelque chose comme 1.1.x
```

> 💡 **Pourquoi Bun ?** C'est un runtime JavaScript ultra-rapide (écrit en Zig) qui remplace npm/node pour le dev. Il est 10x plus rapide pour `install` et supporte nativement TypeScript. On l'utilise pour TOUTES les commandes dans ce projet.

---

## 2. Installation locale (de A à Z)

> 💡 **TL;DR** — si tu veux juste démarrer vite, copie-colle ces 4 commandes :
> ```bash
> unzip wakhtane.zip && cd wakhtane
> bun install
> bun run db:push
> bun run dev
> ```
> Puis ouvre http://localhost:3000 dans ton navigateur.

---

### 2.1 Récupérer le code

```bash
# Si tu as reçu le projet en .zip, décompresse-le :
unzip wakhtane.zip
cd wakhtane

# Sinon, depuis git :
git clone <url-du-repo>
cd wakhtane
```

### 2.2 Installer les dépendances

```bash
bun install
```

Cette commande :
- Lit le fichier `package.json`
- Télécharge et installe tous les paquets dans `node_modules/`
- Crée `bun.lock` (verrouillage des versions)

**Ce qui est installé** (les principaux) :

| Paquet | Rôle |
|--------|------|
| `next` (16) | Framework React SSR/App Router |
| `react` / `react-dom` (19) | Bibliothèque UI |
| `typescript` | Typage statique |
| `tailwindcss` (4) | Styles utilitaires |
| `@radix-ui/*` | Composants accessibles (base de shadcn/ui) |
| `prisma` + `@prisma/client` | ORM base de données |
| `bcryptjs` | Hashage des mots de passe |
| `jsonwebtoken` | Création/vérification des JWT |
| `lucide-react` | Icônes (Radio, Menu, Sun, Moon, Plus...) |
| `next-themes` | Mode clair/sombre/système |
| `sonner` | Notifications toast modernes |
| `zod` | Validation de schémas |
| `react-hook-form` | Gestion de formulaires |
| `zustand` | State management léger |

> ⏱️ Compter 30-60s selon ta connexion. Bun est beaucoup plus rapide que npm.

### 2.3 Configurer les variables d'environnement

Le fichier `.env` est **déjà créé** avec des valeurs de développement.
Ouvre-le et vérifie qu'il contient :

```bash
# Base de données (SQLite fichier local en dev)
DATABASE_URL="file:./db/custom.db"

# Authentification
JWT_SECRET="wakhtane-secret-dev-local-a-changer-en-production-1234567890"
JWT_EXPIRES_IN="7d"

# URL publique de l'app
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

> ⚠️ **Pour la production**, génère un vrai `JWT_SECRET` :
> ```bash
> openssl rand -base64 64
> ```
> Et remplace la valeur dans `.env` (ou dans les variables Netlify).

### 2.4 Initialiser la base de données

```bash
bun run db:push
```

Cette commande :
1. Lit le schéma dans `prisma/schema.prisma`
2. Crée le fichier SQLite `db/custom.db` (s'il n'existe pas)
3. Crée les tables `Utilisateur`, `Post`, `Media`
4. Génère le client Prisma TypeScript (dans `node_modules/@prisma/client`)

Tu devrais voir :
```
🚀  Your database is now in sync with your Prisma schema. Done in 13ms
✔ Generated Prisma Client (v6.19.2)
```

### 2.5 Vérifier que tout est OK

```bash
bun run lint
```

Doit afficher (sans erreur) :
```
$ eslint .
```

Si tu vois des erreurs ici, c'est qu'il manque quelque chose — relis les étapes ci-dessus.

---

## 3. Démarrer le serveur de dev

```bash
bun run dev
```

Le serveur démarre sur **http://localhost:3000**. Tu verras :

```
▲ Next.js 16.1.3 (Turbopack)
- Local:        http://localhost:3000
✓ Ready in 655ms
```

Ouvre ton navigateur sur **http://localhost:3000**.

### Scripts disponibles

| Commande | Action |
|----------|--------|
| `bun run dev` | Démarre le serveur de développement (hot reload) |
| `bun run build` | Build de production |
| `bun run start` | Démarre le serveur de production (après build) |
| `bun run lint` | Vérifie le code avec ESLint |
| `bun run db:push` | Pousse le schéma Prisma vers la BDD |
| `bun run db:generate` | Régénère le client Prisma |
| `bun run db:reset` | Réinitialise la BDD (⚠️ efface les données) |
| `bunx prisma studio` | Ouvre une interface web pour parcourir la BDD |

---

## 4. Tester l'app

### 4.1 Parcours complet

1. Va sur **http://localhost:3000** → tu es redirigé vers `/connexion` (page protégée)
2. Clique sur **« S'inscrire »** → remplis le formulaire (prénom, pseudo, email, mot de passe)
3. Clique sur **« Créer mon compte »** → tu es connecté et redirigé vers le feed
4. Écris un message dans la zone **« Quoi de neuf ? »** → clique sur **« Publier »**
5. Ton post apparaît en haut du fil d'actualité
6. Clique sur l'icône 🌙 en haut à droite → bascule entre clair / sombre / système
7. Clique sur ton avatar → menu avec **Déconnexion**

### 4.2 Captures d'écran

Des captures sont disponibles dans `download/` :
- `capture-connexion.png` — page de connexion
- `capture-inscription.png` — page d'inscription
- `capture-feed-clair.png` — feed en mode clair
- `capture-feed-sombre.png` — feed en mode sombre

---

## 5. Structure du projet

```
wakhtane/
├── prisma/
│   └── schema.prisma              ← Schéma de la base de données (modèles)
├── db/
│   └── custom.db                  ← Fichier SQLite (créé au 1er db:push)
├── src/
│   ├── app/                       ← Pages et API routes (App Router Next.js 16)
│   │   ├── layout.tsx             ← Layout racine (police, ThemeProvider, Toaster)
│   │   ├── page.tsx               ← Page principale / (feed, protégée)
│   │   ├── globals.css            ← Styles globaux + tokens de design (palette teal/ambre)
│   │   ├── connexion/
│   │   │   └── page.tsx           ← Page de connexion
│   │   ├── inscription/
│   │   │   └── page.tsx           ← Page d'inscription
│   │   └── api/                   ← API routes (backend)
│   │       ├── auth/
│   │       │   ├── inscription/route.ts
│   │       │   ├── connexion/route.ts
│   │       │   ├── deconnexion/route.ts
│   │       │   └── me/route.ts
│   │       └── posts/
│   │           └── route.ts       ← GET (liste) + POST (créer)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── barre-haute.tsx    ← Barre supérieure (menu, logo, recherche, avatar)
│   │   │   ├── logo.tsx           ← Logo Wakhtâane (icône Radio + texte dégradé)
│   │   │   └── bouton-theme.tsx   ← Toggle clair/sombre/système
│   │   ├── auth/
│   │   │   ├── formulaire-connexion.tsx
│   │   │   └── formulaire-inscription.tsx
│   │   ├── posts/
│   │   │   ├── composeur-post.tsx ← Zone de saisie pour publier
│   │   │   ├── carte-post.tsx     ← Affichage d'un post dans le feed
│   │   │   └── feed.tsx           ← Conteneur du fil d'actualité
│   │   ├── fournisseur-theme.tsx  ← Enveloppe next-themes
│   │   └── ui/                    ← Composants shadcn/ui (déjà installés)
│   ├── lib/
│   │   ├── db.ts                  ← Client Prisma (singleton)
│   │   ├── auth.ts                ← Utilitaires JWT + bcrypt + cookies
│   │   └── utils.ts               ← Utilitaires divers (cn pour classes)
│   ├── types/
│   │   └── index.ts               ← Types TypeScript partagés (UtilisateurPublic, etc.)
│   └── proxy.ts                   ← Middleware de protection des routes (Next.js 16)
├── public/                        ← Fichiers statiques (logo.svg, etc.)
├── .env                           ← Variables d'environnement (PAS en git)
├── package.json                   ← Dépendances + scripts npm
├── tailwind.config.ts             ← Config Tailwind
├── next.config.ts                 ← Config Next.js
├── tsconfig.json                  ← Config TypeScript
└── worklog.md                     ← Journal de bord (à mettre à jour à chaque session)
```

---

## 6. Architecture du code

### 6.1 Flux d'une requête (exemple : publier un post)

```
[Utilisateur tape un message]
            ↓
[ComposeurPost.tsx] (Client Component)
   - useState pour le contenu
   - fetch POST /api/posts
            ↓
[POST /api/posts] (API route, serveur)
   - obtenirUtilisateurCourant() ← lit le cookie JWT
   - validation du contenu
   - db.post.create() ← Prisma écrit en BDD
   - renvoie le post créé
            ↓
[ComposeurPost.tsx]
   - onPostCree(post) ← callback vers le parent
            ↓
[Feed.tsx]
   - setPosts([nouveauPost, ...anciens]) ← ajoute en tête
   - React re-render → CartePost affiche le nouveau post
```

### 6.2 Server Components vs Client Components

Next.js 16 distingue deux types de composants :

| Type | Quand l'utiliser | Exemple dans le projet |
|------|------------------|------------------------|
| **Server Component** (défaut) | Chargement de données BDD, SEO, pas d'interactivité | `page.tsx` (feed), `layout.tsx` |
| **Client Component** (`"use client"`) | useState, onClick, useEffect, fetch côté client | `BarreHaute`, `ComposeurPost`, `Feed`, formulaires |

**Règle d'or** : un Server Component ne peut PAS passer une fonction à un Client Component ( erreur `Event handlers cannot be passed to Client Component props`).

### 6.3 Protection des routes

Le fichier `src/proxy.ts` (anciennement `middleware.ts` dans Next.js 15) intercepte chaque requête :

- Route `/` (feed) **sans cookie** → redirect `/connexion?suivant=/`
- Route `/connexion` ou `/inscription` **avec cookie** → redirect `/`
- Autres cas → laisse passer

Le proxy ne vérifie que la **présence** du cookie (pas sa validité) — il tourne sur le runtime Edge, pas accès à Prisma. La vraie vérification du JWT se fait dans `obtenirUtilisateurCourant()` côté API.

---

## 7. Base de données (Prisma)

### 7.1 Schéma actuel (MVP)

3 modèles dans `prisma/schema.prisma` :

```
Utilisateur (id, email, pseudo, prenoms, nom, motDePasse, couleur, initiales, ...)
    ↓ 1:N
Post (id, auteurId, contenu, createdAt, ...)
    ↓ 1:N
Media (id, postId, url, ordre, ...)
```

### 7.2 Modifier le schéma

1. Édite `prisma/schema.prisma`
2. Applique : `bun run db:push`
3. Le client Prisma est régénéré automatiquement

### 7.3 Plus tard : modèles à ajouter

D'après le contexte projet :
- `Commentaire` (post + auteur + contenu)
- `Like` (post + utilisateur, unique)
- `Abonnement` (abonné + cible, unique)

### 7.4 Voir les données en dev

```bash
bunx prisma studio
```

Ouvre une interface web sur http://localhost:5555 pour parcourir/éditer les tables.

---

## 8. Authentification (JWT)

### 8.1 Comment ça marche

```
[Inscription/Connexion]
    ↓
1. Vérification email/pseudo en BDD
2. Hashage mot de passe : bcrypt(motDePasse, 10) → "hash"
3. Création du JWT : jwt.sign({idUtilisateur, pseudo}, JWT_SECRET)
4. Pose du cookie httpOnly : Set-Cookie: wakhtane_token=<jwt>; HttpOnly; Secure; SameSite=Lax
    ↓
[Requêtes suivantes]
    ↓
5. Le navigateur renvoie automatiquement le cookie
6. obtenirUtilisateurCourant() lit le cookie, vérifie le JWT, charge l'utilisateur
    ↓
[Déconnexion]
    ↓
7. Set-Cookie: wakhtane_token=; Max-Age=0  ← supprime le cookie
```

### 8.2 Pourquoi httpOnly ?

Le cookie `httpOnly` ne peut **pas** être lu par JavaScript. Même si un script malveillant s'exécute sur la page (attaque XSS), il ne peut pas voler le JWT. C'est la meilleure pratique pour le web moderne.

### 8.3 Fichiers clés

| Fichier | Rôle |
|---------|------|
| `src/lib/auth.ts` | Toutes les fonctions : `hashMotDePasse`, `creerJeton`, `obtenirUtilisateurCourant`, etc. |
| `src/proxy.ts` | Protection des routes (redirect si non connecté) |
| `src/app/api/auth/*` | 4 routes : inscription, connexion, deconnexion, me |

---

## 9. Variables d'environnement

Fichier `.env` (à la racine) :

```bash
# Base de données
# Dev : SQLite (fichier local)
# Prod : URL PostgreSQL fournie par Supabase/Neon
DATABASE_URL="file:/home/z/my-project/db/custom.db"

# Auth
# Clé secrète pour signer les JWT (DOIT être longue et aléatoire en prod)
JWT_SECRET="wakhtane-secret-dev-local-a-changer-en-production-1234567890"
JWT_EXPIRES_IN="7d"

# URL publique de l'app
# Dev : localhost:3000
# Prod : https://ton-app.netlify.app
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

> ⚠️ **JAMAIS** de committer `.env` avec de vraies clés. Le fichier `.gitignore` doit contenir `.env`.

---

## 10. Prochaines étapes

D'après le contexte projet, voici la roadmap (par ordre de priorité) :

### Étape 2 — Upload d'images
- Route `POST /api/upload/post-images`
- Preview dans le composeur
- Grille d'affichage dans `CartePost` (1 à 4 images)
- Stockage : `public/uploads/posts/` en dev, Cloudinary en prod

### Étape 3 — Interactions
- Like (toggle) — modèle `Like` + route `/api/posts/[id]/like`
- Commentaires — modèle `Commentaire` + routes CRUD
- Affichage des compteurs réels dans `CartePost`

### Étape 4 — Profil utilisateur
- Page `/profil/[pseudo]`
- Liste des posts de l'utilisateur
- Édition de son propre profil (bio, image)

### Étape 5 — Social
- Follow / unfollow (modèle `Abonnement`)
- Feed personnalisé (posts des personnes suivies)
- Recherche d'utilisateurs

### Étape 6 — Préparation Netlify
- Migration BDD → Supabase (PostgreSQL)
- Migration images → Cloudinary
- Fichier `netlify.toml`
- Variables d'environnement Netlify

---

## 11. Déploiement sur Netlify

### 11.1 Limitations de Netlify à anticiper

| Aspect | En dev | Sur Netlify |
|--------|--------|-------------|
| Base de données | SQLite (fichier local) | ⚠️ Pas de FS persistant → migrer vers **Supabase** |
| Stockage images | `public/uploads/` | ⚠️ Pas de FS persistant → migrer vers **Cloudinary** |
| WebSockets | OK en local | ❌ Non supporté → on n'en a pas besoin pour du async |
| Fonctions serverless | - | ✅ Les API routes sont auto-converties |

### 11.2 Étapes du déploiement

1. **Créer un compte Supabase** (gratuit) → nouvelle base PostgreSQL
2. **Mettre à jour le schéma Prisma** :
   ```prisma
   datasource db {
     provider = "postgresql"  // ← changer de sqlite à postgresql
     url      = env("DATABASE_URL")
   }
   ```
3. **Mettre à jour `.env`** avec l'URL Supabase :
   ```
   DATABASE_URL="postgresql://user:pass@db.xxx.supabase.co:5432/postgres"
   ```
4. **Pousser le schéma vers Supabase** : `bun run db:push`
5. **Connecter le repo à Netlify** :
   - Dashboard Netlify → « Add new site » → « Import an existing project »
   - Choisir GitHub/GitLab → sélectionner le repo
6. **Configurer le build** :
   - Build command : `bun run build`
   - Publish directory : `.next`
   - Le plugin `@netlify/plugin-nextjs` est installé automatiquement
7. **Ajouter les variables d'environnement** dans Netlify :
   - `DATABASE_URL` (URL Supabase)
   - `JWT_SECRET` (générer avec `openssl rand -base64 64`)
   - `NEXT_PUBLIC_APP_URL` (URL Netlify)
8. **Déployer** ! 🚀

### 11.3 Fichier `netlify.toml` (à créer avant déploiement)

```toml
[build]
  command = "bun run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## 12. Dépannage

### Erreur : `JWT_SECRET manquant`
→ Vérifie que `.env` existe et contient `JWT_SECRET=...`. Redémarre le serveur dev après modification.

### Erreur : `prisma:query ... table does not exist`
→ Tu as oublié de pousser le schéma : `bun run db:push`

### Erreur : `Event handlers cannot be passed to Client Component props`
→ Tu passes une fonction d'un Server Component vers un Client Component. Solution : convertir le parent en Client Component, ou utiliser un `useEffect` côté client.

### Erreur : `The Proxy file must export a function named proxy`
→ Next.js 16 a renommé `middleware.ts` en `proxy.ts` et exige que la fonction s'appelle `proxy` (pas `middleware`).

### Page blanche après modification du schéma
→ Redémarre le serveur dev : `Ctrl+C` puis `bun run dev`. Le cache `.next` peut être corrompu : `rm -rf .next && bun run dev`.

### Le mode sombre ne s'applique pas
→ Vérifie que `<FournisseurTheme>` enveloppe bien `{children}` dans `layout.tsx`, et que `globals.css` définit bien les variables sous `.dark`.

### Oubli du mot de passe
→ En dev, ouvre `bunx prisma studio`, va dans la table `Utilisateur`, supprime ton compte, réinscris-toi. (En prod, on fera une page « mot de passe oublié ».)

---

## Aide-mémoire

```bash
# Commandes essentielles
bun install              # installer les deps
bun run dev              # démarrer en dev (localhost:3000)
bun run lint             # vérifier le code
bun run db:push          # appliquer le schéma Prisma
bunx prisma studio       # interface BDD (localhost:5555)

# En cas de souci
rm -rf .next             # vider le cache Next
rm db/custom.db          # reset BDD dev (puis db:push)
bun run lint             # vérifier qu'il n'y a pas d'erreurs
```

---

**Bonne lecture du code ! N'oublie pas de consulter `worklog.md` pour suivre l'avancement étape par étape.**
