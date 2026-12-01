# Cartographie du code — Wakhtâane

> Ce fichier te donne une **vue d'ensemble** de comment tous les fichiers sont reliés.
> Garde-le ouvert à côté de ton éditeur pour ne jamais te perdre.
> En un coup d'œil : qui importe quoi, qui appelle qui, où est chaque chose.

---

## 1. Les 3 catégories de fichiers

| Catégorie | Qui les a créés ? | Tu y touches ? |
|-----------|------------------|---------------|
| **A. Code métier Wakhtâane** | Moi (cette session) | ✅ Oui, souvent |
| **B. Composants shadcn/ui** (`src/components/ui/*`) | Générés par la commande `shadcn init` | ⚠️ Rarement (juste pour styler) |
| **C. Hooks utilitaires** (`src/hooks/*`) | Générés par shadcn/ui | ❌ Non, on les utilise juste |

> 💡 **Pourquoi on ne touche pas à B et C ?** Ce sont des bibliothèques standardisées.
> On les utilise comme des Legos : on les importe, on les assemble, mais on ne les modifie pas.
> Ça permet de les mettre à jour sans casser notre code.

---

## 2. Réponse à tes questions sur `use-toast` et `use-mobile`

### `src/hooks/use-toast.ts` (généré par shadcn/ui, NE PAS MODIFIER)
- Hook pour afficher des **toasts** (petites notifications en bas d'écran).
- Utilisé par le composant `<Toaster />` (dans `src/components/ui/toaster.tsx`).
- **Dans Wakhtâane on ne l'utilise PAS directement** — on préfère **Sonner** (`src/components/ui/sonner.tsx`) qui est plus moderne.
- Tu peux l'ignorer, il est là parce que shadcn l'installe par défaut.

### `src/hooks/use-mobile.ts` (généré par shadcn/ui, NE PAS MODIFIER)
- Hook `useIsMobile()` qui renvoie `true` si la fenêtre fait moins de 768px.
- Utilisé par certains composants shadcn (Drawer, Dialog...) pour adapter leur comportement.
- On ne l'appelle pas directement dans notre code.

> 📌 **Règle** : tout fichier dans `src/hooks/` ou `src/components/ui/` est **généré** — pas besoin de le lire pour comprendre le projet.

---

## 3. La « map » visuelle du projet

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         L'UTILISATEUR NAVIGUE                            │
│                    (URL : /connexion, /inscription, /)                   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  src/app/layout.tsx  ← Layout racine (englobe TOUT)                     │
│  ─────────────────                                                     │
│  - Police Inter (next/font)                                            │
│  - <FournisseurTheme>  (mode clair/sombre)                             │
│  - <Toaster /> + <ToasterSonner />  (notifications)                    │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         LES 3 PAGES                                     │
│                                                                         │
│  /connexion         →  src/app/connexion/page.tsx                      │
│  /inscription       →  src/app/inscription/page.tsx                    │
│  /                  →  src/app/page.tsx           (protégée par proxy) │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    LES COMPOSANTS (qui s'imbriquent)                    │
│                                                                         │
│  page.tsx (Server)                                                      │
│     ├─ <BarreHaute>  ─── src/components/layout/barre-haute.tsx          │
│     │     ├─ <Logo> ─── src/components/layout/logo.tsx                  │
│     │     ├─ <BoutonTheme> ─── src/components/layout/bouton-theme.tsx   │
│     │     ├─ <Sheet> (menu)        ← shadcn/ui                         │
│     │     ├─ <Input> (recherche)   ← shadcn/ui                         │
│     │     ├─ <Button> (+ publier)  ← shadcn/ui                         │
│     │     ├─ <Avatar>              ← shadcn/ui                         │
│     │     └─ <DropdownMenu>        ← shadcn/ui                         │
│     │                                                                   │
│     └─ <Feed>  ─────── src/components/posts/feed.tsx                   │
│           ├─ <ComposeurPost> ─── src/components/posts/composeur-post.tsx│
│           │     ├─ <Textarea>      ← shadcn/ui                         │
│           │     ├─ <Avatar>        ← shadcn/ui                         │
│           │     └─ <Button>        ← shadcn/ui                         │
│           │                                                             │
│           └─ <CartePost> (×N) ─── src/components/posts/carte-post.tsx   │
│                 ├─ <Avatar>          ← shadcn/ui                       │
│                 └─ <Button> (×4 actions) ← shadcn/ui                   │
│                                                                         │
│  connexion/page.tsx → <FormulaireConnexion> ─── src/components/auth/    │
│  inscription/page.tsx → <FormulaireInscription> ─── src/components/auth/│
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼ (fetch HTTP)
┌─────────────────────────────────────────────────────────────────────────┐
│                       LES API ROUTES (backend)                          │
│                                                                         │
│  POST /api/auth/inscription  → src/app/api/auth/inscription/route.ts   │
│  POST /api/auth/connexion    → src/app/api/auth/connexion/route.ts     │
│  POST /api/auth/deconnexion  → src/app/api/auth/deconnexion/route.ts   │
│  GET  /api/auth/me           → src/app/api/auth/me/route.ts            │
│  GET  /api/posts             → src/app/api/posts/route.ts (GET)        │
│  POST /api/posts             → src/app/api/posts/route.ts (POST)       │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼ (importent)
┌─────────────────────────────────────────────────────────────────────────┐
│                    LES UTILITAIRES (lib)                                │
│                                                                         │
│  src/lib/auth.ts   ← hashMotDePasse, creerJeton, obtenirUtilisateur... │
│  src/lib/db.ts     ← db (client Prisma)                                │
│  src/lib/utils.ts  ← cn() (fusion de classes Tailwind)                 │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                  LA BASE DE DONNÉES (Prisma)                            │
│                                                                         │
│  prisma/schema.prisma  ← Schéma (Utilisateur, Post, Media)             │
│  db/custom.db          ← Fichier SQLite (généré par db:push)            │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Qui importe qui ? (matrice des dépendances)

| Fichier | Importe (vers le haut) | Est importé par (vers le bas) |
|---------|------------------------|-------------------------------|
| `src/lib/db.ts` | `@prisma/client` | `auth.ts`, toutes les API routes, `page.tsx` |
| `src/lib/auth.ts` | `db.ts`, `bcryptjs`, `jsonwebtoken`, `next/headers` | toutes les API routes, `page.tsx`, `proxy.ts` |
| `src/types/index.ts` | (rien) | toutes les API routes, `page.tsx`, composants |
| `src/proxy.ts` | `auth.ts` (juste `NOM_COOKIE_AUTH`) | Next.js automatiquement |
| `src/components/layout/logo.tsx` | `lucide-react`, `utils.ts` | `barre-haute.tsx`, pages connexion/inscription |
| `src/components/layout/bouton-theme.tsx` | `next-themes`, shadcn `Button` | `barre-haute.tsx`, pages connexion/inscription |
| `src/components/layout/barre-haute.tsx` | `logo`, `bouton-theme`, shadcn `Sheet/DropdownMenu/Avatar/Button/Input`, `types` | `page.tsx` (feed) |
| `src/components/auth/formulaire-connexion.tsx` | shadcn `Card/Input/Button/Label`, `logo`, `types` | `connexion/page.tsx` |
| `src/components/auth/formulaire-inscription.tsx` | idem | `inscription/page.tsx` |
| `src/components/posts/composeur-post.tsx` | shadcn `Textarea/Avatar/Button`, `types` | `feed.tsx` |
| `src/components/posts/carte-post.tsx` | shadcn `Avatar/Button`, `lucide-react`, `types` | `feed.tsx` |
| `src/components/posts/feed.tsx` | `composeur-post`, `carte-post`, shadcn `Button`, `types` | `page.tsx` |
| `src/app/page.tsx` | `auth.ts`, `db.ts`, `barre-haute`, `feed`, `types` | Next.js route `/` |
| `src/app/api/auth/*` | `auth.ts`, `db.ts`, `types` | fetch depuis formulaires |
| `src/app/api/posts/route.ts` | `auth.ts`, `db.ts`, `types` | fetch depuis `composeur-post`, `feed` |

---

## 5. Le flux d'une action concrète

### Exemple : « l'utilisateur clique sur Publier »

```
1. [ComposeurPost.tsx] — utilisateur tape un texte, clique sur "Publier"
        │
        │  fetch POST /api/posts  { contenu: "..." }
        ▼
2. [src/app/api/posts/route.ts] — fonction POST(requete)
        │
        │  obtenirUtilisateurCourant()  ← lit le cookie JWT
        │        │
        │        ▼
        │  [src/lib/auth.ts] — verifierJeton(jeton)
        │        │
        │        ▼
        │  [src/lib/db.ts] — db.utilisateur.findUnique(...)
        │        │
        │        ▼
        │  retourne l'utilisateur (ou null)
        │
        │  validation du contenu (non vide, max 500)
        │  db.post.create({ contenu, auteurId })
        │        │
        │        ▼
        │  [db/custom.db] — INSERT INTO Post ...
        │
        │  renvoie { ok: true, donnees: { post } }
        ▼
3. [ComposeurPost.tsx] — reçoit la réponse
        │
        │  onPostCree(nouveauPost)
        ▼
4. [Feed.tsx] — setPosts([nouveauPost, ...anciens])
        │
        │  React re-render
        ▼
5. [CartePost.tsx] — affiche le nouveau post (avatar, nom, contenu, boutons)
```

---

## 6. Pourquoi les fichiers sont-ils « dispersés » ?

En fait ils ne le sont pas — ils suivent une **convention Next.js standard** :

```
src/
├── app/              ← Toutes les PAGES et API routes (convention Next.js App Router)
│   ├── page.tsx          → URL /
│   ├── connexion/page.tsx → URL /connexion
│   └── api/              → URL /api/...
├── components/       ← Tous les composants réutilisables
│   ├── ui/               ← shadcn/ui (généré, ne pas toucher)
│   ├── layout/           ← Barre haute, logo, bouton thème
│   ├── auth/             ← Formulaires connexion/inscription
│   └── posts/            ← Composeur, carte, feed
├── lib/              ← Utilitaires (db, auth, utils)
├── hooks/            ← Hooks shadcn (use-toast, use-mobile) — ignorés
├── types/            ← Types TypeScript partagés
└── proxy.ts          ← Middleware (protection routes)
```

**Règle mentale** :
- Je veux modifier une **page** → `src/app/...`
- Je veux modifier un **composant** → `src/components/<categorie>/...`
- Je veux modifier la **logique métier** → `src/lib/...`
- Je veux modifier la **BDD** → `prisma/schema.prisma`

---

## 7. Les fichiers que tu dois vraiment connaître

Si tu devais n'en lire que 7 pour comprendre tout le projet :

1. **`prisma/schema.prisma`** — la structure de la BDD (3 modèles)
2. **`src/lib/auth.ts`** — toute la logique d'authentification (JWT, bcrypt, cookies)
3. **`src/proxy.ts`** — comment les routes sont protégées
4. **`src/app/page.tsx`** — la page principale (feed) et comment elle assemble les composants
5. **`src/components/posts/feed.tsx`** — le client-side du feed (orchestration)
6. **`src/components/posts/composeur-post.tsx`** — comment on publie un post
7. **`src/app/api/posts/route.ts`** — comment le backend valide et stocke un post

Les autres fichiers sont des « briques » plus petites qui s'assemblent dans ceux-ci.
