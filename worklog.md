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

---

### Session 2 — 2026-11-10 (Atlantic/Reykjavik) — Reprise du projet : diagnostic complet + correction

**Agent** : Assistant principal (Z.ai)
**Contexte** : reprise du zip `wakhtaane.zip` fourni par l'utilisateur. Le projet ne démarrait plus sur sa machine.

**Diagnostic (pourquoi le projet ne démarrait pas)** :
1. `package.json` racine **amputé** : il manquait `jsonwebtoken`, `bcryptjs` et les ~28 packages `@radix-ui/*` utilisés par les composants shadcn → `bun install` ne pouvait pas résoudre les imports.
2. `src/generated/prisma` contenait des **binaires Windows** (query_engine-windows.dll.node) → client Prisma inutilisable sur Linux.
3. Fins de ligne **CRLF** dans 39 fichiers (édits/diff impossibles proprement).
4. `carte-post.tsx` : `</div>` en trop → **JSX invalide** (erreur de parse).
5. `carte-post.tsx` + `menu-options-post.tsx` : `obtenirUtilisateurCourant()` (fonction SERVEUR : cookies + Prisma + bcrypt) appelée/importée dans des **CLIENT Components** → la page feed ne pouvait pas compiler.
6. `menu-options-post.tsx` : menu DropdownMenu **vide** (trigger sans enfant) → le bouton « … » n'apparaissait jamais.
7. API `/api/posts/[id]` : GET renvoyait **status 500 en cas de succès** ; DELETE avec autorisation **inversée** (seuls les NON-auteurs pouvaient supprimer) ; status **204 avec corps JSON** (illisible côté client).
8. `layout-feed.tsx` : le bouton « + » de la barre haute passait `setModalOuvert(false)` → le modal de publication ne pouvait jamais s'ouvrir.
9. `feed.tsx` : le bouton « Actualiser » mettait à jour un état jamais rendu (fetch → setState fantôme) + total figé après publication.
10. Divers : classes CSS invalides (`max-w-200`, `tex-lg`, `borbder`, `wrap-break-words`), typos UI (« Fees actualisé », alt `Image ${i+i}`), code mort (state `posts`, `setModalOuvert` local dans la page profil).

**Travail effectué** :
- Fusion du code du zip dans le scaffold sandbox (Next.js 16.1.3 + Turbopack, deps complètes)
- `bun add bcryptjs jsonwebtoken` + `@types/*` ; `package.json` renommé `wakhtaane@0.3.0`
- Prisma 6.19.2 : `db:generate` (client Linux) + `db:push` (SQLite `db/custom.db`)
- Conversion CRLF → LF (39 fichiers)
- Correction des 10 points ci-dessus :
  - l'utilisateur connecté est maintenant passé **en prop** (page serveur → LayoutFeed → Feed → CartePost → MenuOptionsPost ; `UtilisateurPublic | null` sur les pages publiques)
  - menu « … » implémenté : Supprimer (si auteur) / Copier le lien / Signaler (placeholder)
  - bouton « + » de la barre haute ouvre le ComposeurModal ; « Mon profil » redirige vers `/profil/[pseudo]`
  - Feed simplifié : rendu direct des props + `router.refresh()` pour « Actualiser »
- ESLint : ignores étendus (src/generated, upload, archives…) → **0 erreur, 0 warning**
- Docs : `GUIDE-INSTALLATION-COMPLET.md` et `CARTOGRAPHIE.md` conservés à la racine ; docs du projet YOONWII (autre projet) archivées dans `archives-yoonwii/`
- Base de données **remise à zéro** (compte test + ancien compte sandbox `abdoulazizbarry_officiel` supprimés, cf. choix utilisateur « reprendre de zéro »)

**Vérification (agent-browser, parcours complet)** ✅ :
- `/` non connecté → redirection vers `/connexion` (proxy.ts OK)
- Inscription « Fatou Ndiaye / @fatou » → redirection feed + toast de bienvenue
- Bouton « + » → ComposeurModal s'ouvre ; publication texte → post en tête de feed
- Publication avec **upload d'image** (preview, retrait, publication, grille 1 image) ✅
- Clic sur un post → page détail `/post/[id]` (bouton retour, actions, placeholder commentaires)
- Profil `/profil/fatou` : bandeau, onglets, post avec menu
- Menu « … » → Supprimer → confirm navigateur → **suppression réelle + disparition du post** (autorisation correcte)
- Basculer clair/sombre ✅ ; déconnexion (cookie supprimé) ✅ ; re-connexion par pseudo ✅
- Console navigateur : 0 erreur (1 warning a11y shadcn Dialog sans Description, cosmétique)
- Captures : `download/capture-feed-clair-apres-correction.png`, `capture-feed-sombre-apres-correction.png`, `capture-profil-apres-correction.png`

**Bugs rencontrés et résolus (environnement)** :
- La variable système `DATABASE_URL` du sandbox écrase le `.env` → aligné sur `file:/home/z/my-project/db/custom.db`
- Après suppression du fichier SQLite, le serveur dev gardait l'ancien fd ouvert → redémarrage du serveur requis
- ESLint scannait `upload/` (zip extrait) et `src/generated` → 962 faux positifs → ignores ajoutés

**Décisions prises cette session (par l'utilisateur)** :
- Diagnostic complet demandé (pas seulement le symptôme « ne démarre pas »)
- Runtime : **Bun** (confirmé)
- Docs YOONWII : archivées (projet distinct, « pas important »)
- Base de données : **reprendre de zéro**
- Périmètre : refaire fonctionner le dev, **puis** préparation production (Netlify) — prochaine étape

**Prochaine session (prod — à discuter)** :
- `next build` de vérification (config standalone déjà en place dans next.config.ts)
- Netlify : variables env (DATABASE_URL PostgreSQL Supabase/Neon, JWT_SECRET fort, NEXT_PUBLIC_APP_URL)
- ⚠️ Vérifier `src/proxy.ts` : il importe `@/lib/auth` (Prisma) — fonctionne en dev sur le runtime Node de Next 16, mais à re-vérifier pour le build prod (si souci : extraire `NOM_COOKIE_AUTH` dans un module constant sans import serveur)
- Migrer le schéma vers PostgreSQL (`provider = "postgresql"` + adapter les types SQLite → Postgres)

---
### Session 2 (suite) — 2026-11-10 (Atlantic/Reykjavik) — Portabilité, test E2E automatisé et livraison en .zip

**Agent** : Assistant principal (Z.ai)
**Contexte** : demande de livraison « tous les fichiers dans un .zip ». Avant d'archiver, vérification finale de portabilité + tests automatisés.

**Correctifs apportés (portabilité)** :
1. `.env` : `DATABASE_URL` contenait le chemin ABSOLU du bac à sable (`file:/home/z/my-project/db/custom.db`) → non portable. Remplacé par `file:../db/custom.db` (relatif à `prisma/schema.prisma`, convention Prisma — vérifié par `prisma db push`, qui résout bien vers `db/custom.db` à la racine).
2. `src/lib/db.ts` : découverte importante — le client Prisma résout tout seul les chemins `file:` RELATIFS de `DATABASE_URL` par rapport à **l'emplacement du client généré** (`src/generated/prisma/`), PAS par rapport à la racine du projet (test empirique : `file:./db/custom.db` → « Error code 14: Unable to open the database file »). Le client construit donc maintenant lui-même un chemin **absolu** via `datasourceUrl` (calculé depuis `process.cwd()` en dev SQLite, avec normalisation des antislashs Windows ; en production, l'URL PostgreSQL est renvoyée telle quelle). `GUIDE-INSTALLATION-COMPLET.md` §5 aligné sur la nouvelle valeur.
3. `src/lib/auth.ts` : le cookie d'auth était TOUJOURS marqué `Secure` → en dev sur une URL `http://` simple (accès par IP locale, client non-navigateur), le cookie n'est jamais renvoyé = 401 permanents sur toutes les routes protégées. `Secure` est désormais posé **uniquement en production** (`NODE_ENV === "production"`), à la fois dans `definirCookieAuth` et `supprimerCookieAuth`.

**Test E2E automatisé** : `scripts/test-e2e-wakhtaane.py` (Python stdlib : cookies + multipart), rejouable (semis idempotent) :
- proxy : invité redirigé de `/` vers `/connexion` ; `/connexion` 200 ; connecté servi sur `/` SANS redirection ; après déconnexion, re-redirigé
- auth : inscription/connexion (email OU pseudo), déconnexion, mot de passe faux → 401 (anti-énumération)
- upload d'image (multipart, dimensions via sharp), publication texte + image (201), publication texte seul (201)
- `GET /api/posts` : total = 2 dont 1 post avec image ; `GET /profil/fatou` : 200 avec bandeau
- **Résultat : 10/10** (3 verrous d'assertion du harnais corrigés au passage : jar de cookies partagé entre les modes redirection/non-redirection, apostrophe échappée par React dans le HTML, ordre chronologique des posts)
- ESLint après les 3 correctifs : **0 erreur, 0 warning** ; aucune erreur runtime dans dev.log

**Données de test (base remise à zéro puis re-semée via l'API réelle)** :
- compte : Fatou Ndiaye / **@fatou** / mot de passe **wakhtaane123**
- 2 posts dont 1 avec image (upload réel via `/api/upload/post-images`)

**Livraison** : archive .zip complète (projet réparé + captures + `Dossier/archives-yoonwii/` + anciens snapshots d'étapes + LISEZ-MOI-LIVRAISON.md). `node_modules/`, `.next/` et `src/generated/prisma/` exclus — tout se régénère avec `bun install` puis `bun run db:push`.

**Artéfacts produits / modifiés** :
- `src/lib/db.ts`, `src/lib/auth.ts`, `.env`, `GUIDE-INSTALLATION-COMPLET.md` (§5.1)
- `scripts/test-e2e-wakhtaane.py` (nouveau, inclus dans le zip)
- `LISEZ-MOI-LIVRAISON.md` (nouveau, à la racine du zip)
