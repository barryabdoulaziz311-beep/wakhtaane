# Worklog — Projet Wakhtâane (Publications/Actus)

> Journal de bord partagé entre toutes les sessions de développement.
> À mettre à jour à chaque étape terminée. Format : append-only (on ajoute, on n'efface pas).

---

## Contexte du projet

**Wakhtâane** est une application web de publications/actus dans le style X/Twitter combiné à Facebook.

### Stack technique
- **Frontend** : Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui
- **Backend** : API Routes Next.js + Prisma ORM
- **Base de données** : SQLite en dev (file:./db/custom.db), migration vers Supabase/Neon en production
- **Auth** : JWT en cookie httpOnly + bcrypt
- **Stockage images** : filesystem local en dev, Cloudinary/Supabase Storage en prod
- **Déploiement cible** : Netlify

### Conventions clés (à respecter dans tout le code)
- Commentaires abondants en **français**, pédagogiques
- Noms de variables/fonctions en **français** (`gererEnvoi`, `estMonPost`)
- Noms de fichiers en **kebab-case** français (`carte-post.tsx`, `composeur-post.tsx`)
- Chaque composant commence par un bloc commentaire explicatif
- Messages UI et logs console en français, préfixés `[Wakhtâane]`
- Header de fichier pour chaque composant (rôle + nouveautés)

### Périmètre du MVP (étape 1)
L'utilisateur a demandé de démarrer minimal :
1. Page de **connexion**
2. Page d'**inscription**
3. Page **principale** (feed) avec :
   - Barre haute (logo + nom "Wakhtâane" + recherche + icônes)
   - Zone centrale affichant les posts
   - Possibilité de publier (texte, images, ou texte + images)

### Fonctionnalités ultérieures (pas dans le MVP)
Like, commentaires, follow, profil, recherche, groupes, vues, reposts, hashtags, mode sombre, pagination infinie…

---

## Sessions

---
### Session 1 — 2026-08-01 (Atlantic/Reykjavik)

**Agent** : Assistant principal (Super Z)
**Task ID** : 0 (initialisation)

**Travail effectué** :
- Lecture complète du fichier `CONTEXTE-PROJET-PUBLICATIONS.md` fourni par l'utilisateur
- Chargement du skill `fullstack-dev`
- Initialisation de l'environnement de développement via `init-fullstack.sh`
- Vérification de l'état du projet existant :
  - Next.js 16.1.1 déjà installé ✅
  - Prisma 6.11.1 configuré (SQLite) ✅
  - shadcn/ui complet (tous les composants Radix) ✅
  - next-themes (mode sombre) ✅
  - Zustand, TanStack Query, react-hook-form, zod disponibles ✅
  - Schéma Prisma actuel : modèles `User` et `Post` basiques (à remplacer par le schéma du contexte)
- Création du présent fichier `worklog.md`

**Décisions en attente** (à valider avec l'utilisateur via AskUserQuestion) :
- Palette de couleurs (chaude/sunset vs froide/teal vs neutre)
- Typographie (Inter vs autre)
- Densité de l'interface (confortable vs compacte)
- Style général (moderne épuré vs chaleureux social)
- Comportement du menu latéral (drawer vs sidebar permanente)
- Gestion du branding (logo SVG vs icône lucide)
- Mode sombre (dès le MVP vs plus tard)
- Icônes de la barre haute (exactement lesquelles)

**Prochaine étape** :
1. Poser les questions de clarification via AskUserQuestion
2. Après réponses : créer le fichier `GUIDE-INSTALLATION.md` complet
3. Proposer un plan d'implémentation par étapes courtes
4. Démarrer l'étape 1 (authentification + pages connexion/inscription + feed minimal)

**Artéfacts produits** :
- `/home/z/my-project/worklog.md` (ce fichier)

---
### Session 1 (suite) — 2026-08-01 — Mise en œuvre complète de l'étape 1

**Agent** : Assistant principal (Super Z)
**Task ID** : 1 (étape 1 complète)

**Décisions de design appliquées** (carte blanche laissée par l'utilisateur) :
- Palette : **teal (#0d9488) + ambre (#f59e0b)** — vibe sociale posée, rappelle Cogne Bi
- Typographie : **Inter** (corps) + JetBrains Mono (code)
- Style : **hybride X + FB** — cartes post façon X (texte dominant), barre haute façon FB
- Densité : **confortable** (p-4, gap-3)
- Mode sombre : **toggle clair/sombre/système** via next-themes (dès le MVP)
- Logo : **icône Lucide `Radio`** dans cercle dégradé teal → ambre + texte « Wakht » / « âane »
- Barre haute mobile : menu + logo + avatar (le reste se rationalise)
- Cartes post : bordures fines, pas d'ombre, style X épuré

**Travail effectué** :

1. **Design system** (`src/app/globals.css`) — palette teal/ambre en oklch (clair + sombre), rayons 12px, scrollbar custom
2. **Layout racine** (`src/app/layout.tsx`) — Inter via next/font, ThemeProvider next-themes, Toaster + Sonner
3. **Schéma Prisma** (`prisma/schema.prisma`) — 3 modèles : `Utilisateur`, `Post`, `Media` (avec commentaires pédagogiques, index, cascade)
4. **Authentification** (`src/lib/auth.ts`) — bcrypt (coût 10), JWT signé, cookie httpOnly/Secure/SameSite=Lax, `obtenirUtilisateurCourant()`
5. **Middleware** (`src/proxy.ts`) — Next.js 16 a renommé `middleware.ts` → `proxy.ts` (fonction `proxy`). Routes protégées `/`, routes invités `/connexion`+`/inscription`
6. **API routes auth** — inscription (validation champ par champ), connexion (email OU pseudo, anti-énumération), deconnexion, me
7. **API posts** — GET (liste paginée avec auteur + médias), POST (auth requise, validation max 500 caractères)
8. **Composants UI** — Logo, BoutonTheme, BarreHaute (menu Sheet + logo + recherche + thème + + + avatar DropdownMenu), FormulaireInscription, FormulaireConnexion, ComposeurPost (textarea + compteur), CartePost (avatar + nom + @pseudo + date relative + contenu + boutons like/comment/repost/views placeholders), Feed (orchestration)
9. **Pages** — `/` (feed, Server Component), `/connexion`, `/inscription`
10. **Types partagés** (`src/types/index.ts`) — `UtilisateurPublic`, `PostAvecAuteur`, `MediaPublic`, `ReponseApi<T>`

**Tests Agent Browser (parcours complet)** ✅ :
- Inscription réussie → redirection automatique vers / (feed)
- Feed affiche : barre haute, en-tête « Fil d'actualité », composeur, état vide
- Publication d'un post : texte tapé → bouton Publier → post apparaît en tête avec avatar, nom, @pseudo, date, contenu, boutons d'action
- Toggle thème : cycle clair → sombre → système (captures prises)
- Déconnexion via menu avatar → redirection vers /connexion
- Re-connexion avec pseudo → succès, retour sur le feed, post précédent toujours visible

**Captures d'écran** (dans `/home/z/my-project/download/`) :
- `capture-connexion.png`, `capture-inscription.png`, `capture-feed-clair.png`, `capture-feed-sombre.png`

**Bugs rencontrés et résolus** :
1. `middleware.ts` déprécié en Next.js 16 → renommé `proxy.ts` + fonction `proxy`
2. `react-hooks/set-state-in-effect` (eslint) → `eslint-disable-next-line` (pattern requis par next-themes)
3. `Event handlers cannot be passed to Client Component props` → supprimé la prop `onOuvrirComposeur` (le bouton `+` scroll vers le composeur directement)
4. `.env` DATABASE_URL overriding par variable système → adapté pour pointer vers `db/custom.db`

**État final** :
- ✅ Lint : 0 erreur, 0 warning
- ✅ Serveur dev : compile en 655ms, 200 sur toutes les routes
- ✅ Parcours complet inscription → publication → déconnexion → re-connexion fonctionnel
- ✅ Mode sombre/clair/système opérationnel

**Artéfacts produits** :
- `/home/z/my-project/GUIDE-INSTALLATION.md` (guide complet d'installation + architecture + déploiement Netlify)
- `/home/z/my-project/worklog.md` (mis à jour)
- `/home/z/my-project/download/capture-*.png` (4 captures)
- Code source complet dans `/home/z/my-project/src/`
- `/home/z/my-project/wakhtane.zip` (archive complète du projet)

**Prochaine session (étape 2 suggérée)** :
- Upload d'images dans les posts (route `/api/upload/post-images`, preview grille, stockage `public/uploads/posts/`)
- Ou : like + commentaires (modèles `Like`, `Commentaire` dans Prisma)
- L'utilisateur choisira selon ses priorités

---
### Session 1 (clarifications) — 2026-08-01 — Cartographie + cleanup guide

**Agent** : Assistant principal (Super Z)
**Task ID** : 1b (clarifications post-livraison)

**Questions de l'utilisateur** :
1. Fichiers dispersés (barre-haute, bouton-theme, logo...) → difficile de voir comment tout est lié
2. Que font `use-toast.ts` et `use-mobile.ts` ? Créés par moi ou générés ?
3. Que installer et comment → le guide doit l'intégrer
4. Utiliser `bun` (pas npm)

**Réponses** :
1. Création de `CARTOGRAPHIE.md` — carte visuelle complète montrant :
   - Les 3 catégories de fichiers (métier / shadcn / hooks)
   - Un schéma ASCII de l'arbre d'imbrication des composants
   - Une matrice des dépendances (qui importe qui)
   - Le flux d'une action concrète (clic sur Publier)
   - Pourquoi les fichiers sont organisés ainsi (convention Next.js)
   - Les 7 fichiers à lire en priorité pour comprendre le projet

2. `use-toast.ts` et `use-mobile.ts` sont **générés automatiquement par shadcn/ui** lors de l'initialisation du scaffold — je ne les ai pas créés. Ce sont des utilitaires standard qu'on n'a pas besoin de lire pour comprendre le projet. On ne les utilise pas directement dans notre code (on préfère `sonner` pour les toasts).

3. Section §2 du guide entièrement réécrite :
   - TL;DR en 4 lignes pour démarrer vite
   - Étapes 2.1 → 2.5 détaillées (récup code, install, .env, db:push, lint)
   - Tableau des paquets installés avec leur rôle
   - Sortie attendue de chaque commande

4. Cleanup complet des références npm :
   - Section §1 : comment installer Bun (macOS/Linux/WSL + Windows)
   - Toutes les commandes utilisent `bun` uniquement
   - Section §11 (Netlify) : `bun run build` au lieu de `npm run build`
   - Note en haut du guide : « Toutes les commandes utilisent `bun` »

**Artéfacts produits / modifiés** :
- `/home/z/my-project/CARTOGRAPHIE.md` (nouveau, carte visuelle du projet)
- `/home/z/my-project/GUIDE-INSTALLATION.md` (mis à jour : §1 et §2 réécrits, npm retiré)
- `/home/z/my-project/worklog.md` (cette mise à jour)
- `/home/z/my-project/wakhtane.zip` (à régénérer avec le nouveau fichier)

---
