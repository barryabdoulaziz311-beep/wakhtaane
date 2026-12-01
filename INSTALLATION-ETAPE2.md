# YOONWII — Guide d'installation et configuration (Étape 2)

> **YOONWII** (« la route » en wolof) — application web de gestion routière et transport public.
> Ce guide couvre l'installation complète depuis zéro jusqu'à l'étape 2 incluse
> (carte plein écran + géolocalisation + vue continentale + mode clair/sombre).

---

## 1. Prérequis système

### 1.1 Versions minimales requises

| Outil | Version minimale | Recommandée | Vérifier |
|-------|------------------|-------------|----------|
| **Node.js** | 20.0+ | 22 LTS | `node --version` |
| **Bun** (runtime JS ultra-rapide) | 1.1+ | 1.3+ | `bun --version` |
| **npm** | 10+ | 10+ | `npm --version` |
| **Git** | 2.30+ | dernière | `git --version` |
| **Navigateur** | Chrome 100+ / Firefox 100+ / Safari 16+ | dernière | — |

> ⚠️ **Node.js 20+ est obligatoire** car Next.js 16 utilise des fonctionnalités
> récentes (App Router, Server Components, Turbopack).

### 1.2 Installation de Node.js

#### Option A — via nvm (recommandé, multi-versions)
```bash
# Installer nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# Recharger le shell
source ~/.bashrc   # ou ~/.zshrc

# Installer Node.js 22 LTS
nvm install 22
nvm use 22
nvm alias default 22
```

#### Option B — via le gestionnaire de paquets
- **macOS** : `brew install node@22`
- **Ubuntu/Debian** :
  ```bash
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt install -y nodejs
  ```
- **Windows** : télécharger l'installeur sur https://nodejs.org/

### 1.3 Installation de Bun (optionnel mais recommandé)

Bun est un runtime JavaScript plus rapide que Node.js pour le développement.
Le projet YOONWII est configuré pour l'utiliser.

```bash
# macOS / Linux
curl -fsSL https://bun.sh/install | bash

# Recharger le shell
source ~/.bashrc   # ou ~/.zshrc

# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"
```

> 💡 Si tu n'installes pas Bun, tu peux utiliser `npm` à la place.
> Toutes les commandes `bun run X` se transposent en `npm run X`.

---

## 2. Récupération du code

### 2.1 Si tu reçois le `.zip` YOONWII

```bash
# 1. Dézipper le fichier
unzip yoonwii-etape2.zip -d yoonwii

# 2. Entrer dans le dossier
cd yoonwii

# 3. Vérifier la structure
ls -la
```

Tu devrais voir cette structure :
```
yoonwii/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── carte/
│   │   │   ├── carte-principale.tsx
│   │   │   └── marqueur-utilisateur.tsx
│   │   ├── overlays/
│   │   │   ├── barre-superieure.tsx
│   │   │   ├── bouton-recentrer.tsx
│   │   │   └── bouton-theme.tsx
│   │   └── fournisseur-de-theme.tsx
│   ├── hooks/
│   │   └── use-geolocation.ts
│   ├── lib/
│   │   └── map-config.ts
│   └── types/
│       └── index.ts
├── .env.local
├── INSTALLATION-ETAPE2.md   ← ce fichier
└── README.md                ← guide utilisateur
```

### 2.2 Si tu repars d'un projet Next.js vierge

```bash
# Créer un nouveau projet Next.js 16
npx create-next-app@latest yoonwii --typescript --tailwind --app --turbopack

cd yoonwii
```

Puis copier manuellement les fichiers du `.zip` par-dessus.

---

## 3. Installation des dépendances

### 3.1 Dépendances npm/bun

À la racine du projet, exécuter :

```bash
# Avec Bun (recommandé)
bun install

# OU avec npm
npm install
```

### 3.2 Dépendances spécifiques à YOONWII

Le projet utilise ces packages en plus du Next.js standard :

```bash
# Carte MapLibre GL JS + client Socket.IO (prévu pour l'étape 5)
bun add maplibre-gl@^5.3.0 socket.io-client@^4.8.1

# OU avec npm
npm install maplibre-gl@^5.3.0 socket.io-client@^4.8.1
```

> ℹ️ Le projet est pré-configuré avec **shadcn/ui**, **next-themes**, **Tailwind CSS 4**
> et **lucide-react** (déjà inclus dans le scaffold de base).

### 3.3 Liste complète des dépendances utiles

Voici les versions installées et testées (voir `package.json`) :

| Package | Version | Rôle |
|---------|---------|------|
| `next` | ^16.1.1 | Framework React full-stack |
| `react` / `react-dom` | ^19.0.0 | UI |
| `typescript` | ^5 | Typage statique |
| `tailwindcss` | ^4 | Styles utilitaires |
| `maplibre-gl` | ^5.3.0 | Carte interactive |
| `socket.io-client` | ^4.8.3 | Client WebSocket (étape 5) |
| `next-themes` | ^0.4.6 | Gestion mode clair/sombre |
| `lucide-react` | ^0.525.0 | Icônes |
| `bun-types` | ^1.3.4 | Types pour Bun |

---

## 4. Configuration

### 4.1 Variables d'environnement

Le fichier `.env.local` doit contenir :

```bash
# URL publique de l'application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Position par défaut de la carte (Dakar, Sénégal)
NEXT_PUBLIC_DEFAULT_LAT=14.6928
NEXT_PUBLIC_DEFAULT_LNG=-17.4467
NEXT_PUBLIC_DEFAULT_ZOOM=12

# URL du service WebSocket (sera utilisé à l'étape 5)
NEXT_PUBLIC_WS_URL=http://localhost:3003
WS_PORT=3003
```

> ⚠️ **Important** : les variables préfixées par `NEXT_PUBLIC_` sont exposées au
> navigateur. NE JAMAIS y mettre de secret (clé API privée, mot de passe).

### 4.2 Configuration TypeScript

Le fichier `tsconfig.json` doit contenir les alias de chemins :

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Cela permet d'écrire `import { ... } from '@/lib/utils'` au lieu de
`import { ... } from '../../lib/utils'`.

### 4.3 Configuration Tailwind CSS 4

Le fichier `postcss.config.mjs` minimal :

```js
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

Le fichier `src/app/globals.css` contient :
- L'import Tailwind 4 (`@import "tailwindcss"`)
- La palette **Wolof Warm** (terracotta + ocre + sable crème)
- Les variantes clair/sombre (variables CSS `:root` et `.dark`)
- Les styles du marqueur utilisateur (point bleu pulsant)

### 4.4 Configuration Next.js

Le fichier `next.config.ts` minimal :

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',  // build standalone (déploiement facile)
  typescript: {
    ignoreBuildErrors: true,  // tolérant pendant le dev
  },
  reactStrictMode: false,
}

export default nextConfig
```

---

## 5. Démarrage du projet

### 5.1 En développement

```bash
# Avec Bun
bun run dev

# OU avec npm
npm run dev
```

L'application sera accessible sur **http://localhost:3000**.

### 5.2 Vérifications de bon fonctionnement

Une fois la page chargée dans le navigateur, tu dois voir :

1. ✅ La carte plein écran centrée sur Dakar (Sénégal)
2. ✅ La barre supérieure avec le logo YOONWII + bouton thème ☀/☾
3. ✅ Un bouton rond "Me localiser" en haut à droite
4. ✅ Les contrôles de zoom (+/-) en bas à droite
5. ✅ L'échelle métrique en bas à gauche

### 5.3 Tester la géolocalisation

1. Clique sur le bouton rond "Me localiser" en haut à droite
2. Le navigateur demande la permission → clique sur **Autoriser**
3. Un **point bleu pulsant** apparaît à ta position réelle
4. Le bouton devient "Recentrer sur ma position"
5. Clic → la carte zoome avec animation jusqu'à ta position (zoom 15)

> ⚠️ **HTTPS obligatoire en production** pour la géolocalisation.
> En local (localhost), ça marche sans HTTPS.

### 5.4 Tester le mode sombre

- Clique sur le bouton ☀/☾ en haut à droite
- La carte bascule entre tuiles claires (CartoDB light_all) et sombres (CartoDB dark_all)
- L'anti-flash dark mode empêche le "flash blanc" au chargement

### 5.5 Tester le dézoom continental

- Clique sur le bouton "-" (zoom out) plusieurs fois
- Ou utilise la molette de la souris
- Tu peux dézoomer jusqu'au niveau 2 (vue continentale : Afrique visible)

---

## 6. Lint et qualité du code

### 6.1 Vérifier le lint

```bash
bun run lint
# ou
npm run lint
```

Doit afficher : `0 errors, 0 warnings`.

### 6.2 Build de production (vérification)

```bash
# Avec Bun (attention : ne pas utiliser en dev)
# bun run build

# Avec npm
npm run build
```

> ℹ️ En développement local, le serveur `dev` suffit.
> Le `build` est utile pour vérifier qu'il n'y a pas d'erreurs TypeScript.

---

## 7. Structure des fichiers détaillée

### 7.1 `src/types/index.ts` — Types TypeScript partagés

Contient les interfaces `Position`, `Arret`, `Ligne`, `Bus`, `Utilisateur`.
Centraliser les types ici permet de les réutiliser partout sans duplication.

### 7.2 `src/lib/map-config.ts` — Configuration de la carte

- `POSITION_DEFAUT` : centre de la carte par défaut (Dakar)
- `ZOOM_DEFAUT` : niveau de zoom initial (12 = ville)
- `BORNES_MONDE` : bornes géographiques monde entier (pour dézoomer jusqu'à l'Afrique)

### 7.3 `src/hooks/use-geolocation.ts` — Hook de géolocalisation

Hook React qui :
- Suit la position via `navigator.geolocation.watchPosition()`
- Gère les permissions (inactif, en-cours, succes, erreur, refuse)
- Traduit les erreurs en français
- Nettoie le listener au démontage

### 7.4 `src/components/carte/carte-principale.tsx` — Carte plein écran

Composant principal qui :
- Initialise MapLibre dans un `useEffect`
- Change automatiquement de style (clair/sombre) selon le thème
- Intègre le hook `useGeolocation`
- Affiche le `MarqueurUtilisateur` quand la position est acquise
- Permet le dézoom jusqu'au niveau 2 (vue continentale)

### 7.5 `src/components/carte/marqueur-utilisateur.tsx` — Point bleu

DOM marker MapLibre avec :
- Cercle bleu plein bordé blanc (le point central)
- Halo bleu transparent pulsant (animation CSS 2s)
- Caché tant qu'aucune position acquise

### 7.6 `src/components/overlays/bouton-recentrer.tsx` — Bouton flottant

Bouton circulaire avec 4 états visuels :
- `inactif` → icône Locate
- `en-cours` → Loader2 qui tourne
- `succes` → icône LocateFixed (cible verrouillée)
- `erreur` / `refuse` → AlertCircle + couleur destructive

### 7.7 `src/components/overlays/bouton-theme.tsx` — Toggle clair/sombre

Bouton qui bascule entre les modes via `next-themes`.
Gère l'hydratation (placeholder pendant que `resolvedTheme` est undefined).

### 7.8 `src/components/overlays/barre-superieure.tsx` — Header overlay

Barre supérieure avec :
- Logo YOONWII (icône Bus + texte dans la police Outfit)
- Placeholder barre de recherche (cachée sur mobile)
- Bouton thème à droite

### 7.9 `src/components/fournisseur-de-theme.tsx` — Wrapper next-themes

Enveloppe l'app avec `next-themes` pour gérer le mode clair/sombre.

### 7.10 `src/app/layout.tsx` — Layout racine

- Charge les polices Manrope (corps) et Outfit (titres) via `next/font/google`
- `<html lang="fr">` pour l'accessibilité
- Script anti-flash inline dans `<head>` (lit `localStorage.theme` avant le rendu React)
- `<FournisseurDeTheme>` pour next-themes
- Métadonnées YOONWII (title, description, OpenGraph)
- Viewport mobile-first (no-zoom, theme-color par mode)

### 7.11 `src/app/page.tsx` — Page principale

Layout carte plein écran + overlays :
- `<CartePrincipale>` chargée dynamiquement (`ssr: false` car MapLibre utilise `window`)
- `<BarreSuperieure>` overlay en haut

### 7.12 `src/app/globals.css` — Styles globaux

- Import Tailwind 4
- Palette **Wolof Warm** (terracotta `#C2410C` + ocre `#D4A017` + sable crème)
- Variables CSS pour les deux modes (`:root` clair, `.dark` sombre)
- Classe `.carte-plein-ecran` (absolute, 100vw × 100dvh)
- Styles du marqueur utilisateur + animation `yoonwii-pulse`

---

## 8. Dépannage (Troubleshooting)

### 8.1 La carte ne s'affiche pas (écran blanc)

**Cause probable** : MapLibre n'a pas pu charger.

**Solutions** :
1. Vérifier la console du navigateur (F12) pour les erreurs
2. Vérifier la connexion internet (les tuiles CartoDB nécessitent un accès web)
3. Redémarrer le serveur dev : `bun run dev`

### 8.2 La carte est floue

**Cause** : Les tuiles raster 256px sont étirées sur les écrans Retina.

**Solution** : YOONWII utilise automatiquement les tuiles `@2x` (512px) via
la détection `window.devicePixelRatio`. Si toujours flou :
- Vérifier que `window.devicePixelRatio > 1` dans la console
- Forcer le mode HiDPI en éditant `carte-principale.tsx` :
  ```ts
  // Remplacer estEcranHautDPI() par true
  function genererStyleCarte(variant: 'clair' | 'sombre', hautDPI = true) {
  ```

### 8.3 La géolocalisation ne fonctionne pas

**Causes possibles** :

| Cause | Solution |
|-------|----------|
| Pas en HTTPS | En production, HTTPS obligatoire. En localhost, ça marche sans. |
| Permission refusée | Réinitialiser les permissions navigateur (icône cadenas à gauche de l'URL). |
| GPS désactivé (mobile) | Activer le GPS dans les réglages du téléphone. |
| Navigateur non supporté | Utiliser Chrome 100+ / Firefox 100+ / Safari 16+. |
| Bureau sans GPS | La position est basée sur l'IP / WiFi (peu précise, ~100-500m). |

### 8.4 Le mode sombre "flash" blanc au chargement

**Cause** : le script anti-flash n'est pas chargé.

**Solution** : vérifier que `src/app/layout.tsx` contient bien :

```tsx
<head>
  <script dangerouslySetInnerHTML={{ __html: scriptAntiFlash }} />
</head>
```

### 8.5 Erreur "Cannot read properties of null"

**Cause probable** : MapLibre est rendu côté serveur (SSR).

**Solution** : vérifier que `src/app/page.tsx` charge la carte dynamiquement :

```tsx
const CartePrincipale = dynamic(
  () => import('@/components/carte/carte-principale').then((m) => m.CartePrincipale),
  { ssr: false }
)
```

### 8.6 Tuiles CartoDB qui ne chargent pas (erreur AJAX)

**Cause** : MapLibre ne supporte pas la syntaxe Leaflet `{a-d}`.

**Solution** : YOONWII utilise une URL unique sans sous-domaine :
```
https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png
```

### 8.7 Erreur ESLint `react-hooks/refs`

**Cause** : on ne peut pas lire `ref.current` pendant le render React.

**Solution** : utiliser un state miroir en plus du ref :

```tsx
const [carte, setCarte] = useState<maplibregl.Map | null>(null)
const carteRef = useRef<maplibregl.Map | null>(null)

// Dans le useEffect, après chargement :
setCarte(carte)

// Dans le JSX :
{carte && <MarqueurUtilisateur carte={carte} />}
```

---

## 9. Prochaines étapes (après l'étape 2)

L'étape 2 étant terminée, voici la feuille de route :

| Étape | Description | Statut |
|-------|-------------|--------|
| 1 | Setup + carte plein écran | ✅ Fait |
| 2 | Géolocalisation + vue continentale | ✅ Fait |
| 3 | Mock data + lignes + arrêts (polyline) | ⏳ À faire |
| 4 | Sélection ligne + destination (panneau bas) | ⏳ À faire |
| 5 | Service WebSocket + bus temps réel | ⏳ À faire |
| 6 | Bus le plus proche (haversine + halo) | ⏳ À faire |
| 7 | Interactions riches (clic bus, popups arrêts) | ⏳ À faire |
| 8 | Polish production-ready (PWA, README, déploiement) | ⏳ À faire |

---

## 10. Ressources et documentation

### 10.1 Documentation officielle

- **Next.js 16** : https://nextjs.org/docs
- **MapLibre GL JS** : https://maplibre.org/
- **Tailwind CSS 4** : https://tailwindcss.com/docs
- **shadcn/ui** : https://ui.shadcn.com/
- **next-themes** : https://github.com/pacocoursey/next-themes
- **CartoDB basemaps** : https://carto.com/basemaps/
- **OpenStreetMap** : https://www.openstreetmap.org/

### 10.2 Tutoriels utiles

- **MDN Geolocation API** : https://developer.mozilla.org/fr/docs/Web/API/Geolocation_API
- **MapLibre Style Spec** : https://maplibre.org/maplibre-style-spec/
- **React 19 useRef patterns** : https://react.dev/reference/react/useRef

### 10.3 Outils en ligne

- **Coordonnées GPS** : https://www.latlong.net/
- **Tester MapLibre en live** : https://maplibre.org/maplibre-gl-js/docs/examples/

---

## 11. Crédits et licence

- **Tuiles cartographiques** : © OpenStreetMap contributors (licence ODbL) + © CARTO
- **Polices** : Manrope et Outfit (Google Fonts, licence Open Font License)
- **Icônes** : lucide-react (licence ISC)

---

**Fin du guide.** Pour toute question, ouvre le fichier `worklog.md` à la racine
du projet : c'est la mémoire persistante du projet, tenue à jour à chaque session.
