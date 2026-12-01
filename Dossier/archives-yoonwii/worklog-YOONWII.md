# Journal de travail — Application YOONWII

> **YOONWII** (« la route » en wolof) — application de gestion routière / transport public
> dans le style Navigo / Uber / Citymapper. MVP temps réel avec MapLibre GL JS + Socket.IO.

Ce fichier est **la mémoire persistante du projet**. À chaque nouvelle session,
l'agent doit lire ce fichier **en premier** pour comprendre où en est le projet.

---

## État du projet — Session 0 (démarrage)

**Date** : 2026-08-17 (Atlantic/Reykjavik)
**Phase** : Cadrage — aucune ligne de code encore écrite.

### Stack technique validée
- **Framework** : Next.js 16 (App Router, Turbopack)
- **Langage** : TypeScript (strict mode)
- **CSS** : Tailwind CSS 4
- **UI** : shadcn/ui
- **Carte** : MapLibre GL JS + react-map-gl (gratuit, pas de clé API)
- **Tiles carte** : OpenStreetMap (gratuit, communautaire)
- **Temps réel** : Socket.IO (service séparé sous `mini-services/transport-service/`)
- **BDD (MVP)** : aucune — mock data TypeScript
- **Auth (MVP)** : aucune (app publique)
- **PWA** : prévue (manifest.json + service worker)

### Structure cible des dossiers
```
/home/z/my-project/                    # Racine du projet YOONWII
├── src/
│   ├── app/                           # App Router Next.js 16
│   │   ├── layout.tsx                 # Layout racine (fonts + providers)
│   │   ├── page.tsx                   # Page = carte plein écran + overlays
│   │   ├── globals.css                # Tailwind + variables CSS
│   │   └── api/
│   │       └── lignes/route.ts        # GET liste des lignes (mock)
│   ├── components/
│   │   ├── carte/                     # carte-principale, marqueur-*, itineraire-ligne
│   │   ├── overlays/                  # panneau-lignes, panneau-bus-proche, barre-recherche
│   │   └── ui/                        # Composants shadcn
│   ├── hooks/                         # use-geolocation, use-transport, use-lignes
│   ├── lib/                           # map-config, socket, utils (haversine)
│   ├── data/mock-data.ts              # Lignes + arrêts (mock MVP)
│   └── types/index.ts                 # Position, Arret, Ligne, Bus, Utilisateur
├── mini-services/
│   └── transport-service/             # Service Socket.IO séparé (port 3003)
│       ├── index.ts                   # Serveur qui simule le mouvement des bus
│       ├── package.json               # socket.io, jsonwebtoken
│       └── start.sh                   # Script de démarrage
├── public/manifest.json               # PWA
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

### Fonctionnalités implémentées
- Aucune encore — session de cadrage.

### Bugs connus
- Aucun encore.

### Leçons Cogne Bi à NE PAS reproduire
1. Ne JAMAIS mettre `path: '/'` sur le serveur Socket.IO → laisser le défaut `/socket.io/`.
2. Ne PAS passer les paramètres dans l'URL socket.io (`?param=value` est ignoré) → utiliser
   l'option `query` de socket.io : `io(url, { query: { ... } })`.
3. Vérifier singulier/pluriel des relations Prisma (mais on n'a pas de Prisma au MVP).
4. Faire correspondre signature interface TypeScript et implémentation réelle.
5. Si Caddy en prod : ajouter `query: { XTransformPort: '3003' }`.

### Conventions de code
- **Commentaires** : français, abondants, pédagogiques.
- **Variables / fonctions** : français (`gererSelectionLigne`, `calculerDistance`).
- **Fichiers** : kebab-case en français (`carte-principale.tsx`).
- **Messages UI** : français.
- **Logs console** : préfixés par `[YOONWII]`.
- **En-tête de fichier** : bloc commentaire explicatif en haut de chaque composant.

---

## Décisions prises par l'utilisateur (cette session)

- ✅ Stack technique validée (Next.js 16 + MapLibre + Socket.IO séparé).
- ✅ MVP sans base de données (mock data TypeScript) — expliqué à l'utilisateur
   (mock data = données fictives en mémoire pour tester sans vraie BDD).
- ✅ Service WebSocket séparé sous `mini-services/transport-service/` (pattern Cogne Bi).
- ✅ Temps réel intégré DÈS le MVP pour faciliter le futur déploiement production.
- ✅ Hébergement final reporté (Vercel / Netlify / autre — décision plus tard).
- ✅ Code très commenté en français (pédagogie > optimisation prématurée).
- ✅ **Mode couleur** : toggle Clair ET Sombre (les deux supportés).
- ✅ **Langue UI** : français uniquement (Wolof possible plus tard).
- ✅ **Approche déploiement** : se rapprocher le plus possible d'une app finie/déployée
   dès la création (pas de code jetable, structure production-ready).
- ✅ **Démarrage** : étape 1 = mettre et afficher la CARTE d'abord.
   Le reste (mock data, lignes, bus) viendra après.

### Décisions prise par l'assistant (par délégation utilisateur)

- ✅ **Style visuel** : Wolof warm — terracotta `#C2410C` + ocre `#D4A017` + sable crème.
- ✅ **Typographie** : Manrope (corps) + Outfit (titres).
- ✅ **Lignes (quand on y sera)** : 3 lignes fictives de Dakar (cohérent géographiquement,
   sans risque d'inexactitude sur le réseau réel mal documenté).
- ✅ **Périmètre MVP** : standard (3 lignes, ~10 arrêts/ligne, 5-7 bus, géoloc,
   bus le plus proche). On enrichira ensuite (ETA, suivi bus spécifique, popups arrêts).
- ✅ **PWA** : à l'étape polish (pas avant).
- ✅ **Plan** : étapes courtes visibles (une page testable par étape).

---

## Plan de travail immédiat

### Plan d'implémentation par étapes courtes et visibles

1. [✅ FAIT] **Étape 1 — Setup + carte plein écran**
   - Initialiser Next.js 16 + TypeScript + Tailwind 4 + shadcn/ui + MapLibre
   - Créer la structure de dossiers (`src/components/carte/`, `overlays/`, etc.)
   - Configurer les variables d'environnement (Dakar par défaut)
   - Installer Manrope + Outfit
   - Composant `CartePrincipale` : MapLibre plein écran centré sur Dakar
   - Toggle Clair/Sombre avec anti-flash (script `<head>` pattern Cogne Bi)
   - **Livrable visible** : la carte s'affiche plein écran, on peut basculer clair/sombre.

2. [✅ FAIT] **Étape 2 — Géolocalisation utilisateur + vue continentale**
   - Hook `use-geolocation` (`watchPosition`)
   - Composant `MarqueurUtilisateur` (point bleu pulsant)
   - Bouton "recentrer sur moi"
   - `maxBounds` élargi au monde entier + zoom min 2 (vue continentale)
   - **Livrable visible** : point bleu réel, recentrage auto, dézoom possible jusqu'à voir l'Afrique.

3. [À FAIRE] **Étape 3 — Mock data + tracé lignes + arrêts**
   - Créer `src/data/mock-data.ts` (3 lignes fictives de Dakar)
   - Route `/api/lignes` qui renvoie le mock
   - Hook `use-lignes` pour charger
   - Composant `ItineraireLigne` (polyline couleur de ligne)
   - Composant `ArretBus` (marqueurs arrêts)
   - **Livrable visible** : 3 lignes colorées + arrêts sur la carte.

4. [À FAIRE] **Étape 4 — Sélection ligne + destination**
   - Panneau bas (overlay) avec dropdowns Ligne + Destination
   - Quand l'utilisateur choisit → filtrer l'affichage carte
   - **Livrable visible** : on choisit une ligne, elle apparaît.

5. [À FAIRE] **Étape 5 — Service WebSocket + bus temps réel**
   - Créer `mini-services/transport-service/` (Socket.IO, port 3003)
   - Le serveur simule le mouvement des bus le long des lignes
   - Événement `position-bus-mise-a-jour` diffusé toutes les 2-3s
   - Hook `use-transport` (connexion WS + positions reçues)
   - Composant `MarqueurBus` (couleur de ligne + animation interpolation)
   - **Livrable visible** : bus qui bougent sur la carte en temps réel.

6. [À FAIRE] **Étape 6 — Bus le plus proche**
   - Calcul distance haversine user ↔ chaque bus
   - Mise en avant visuelle (halo + taille plus grande)
   - Panneau haut (overlay) avec infos : ligne, numéro bus, ETA estimé, distance
   - **Livrable visible** : le bus le plus proche est mis en avant + panneau info.

7. [À FAIRE] **Étape 7 — Interactions riches**
   - Clic sur bus → recentrage + suivi
   - Clic sur arrêt → popup nom + prochain bus
   - ETA basé sur distance + vitesse moyenne

8. [À FAIRE] **Étape 8 — Polish production-ready**
   - PWA (manifest.json + service worker)
   - Responsive mobile-first
   - Animations fluides
   - README détaillé + script de démarrage `npm run dev:all`
   - Préparation déploiement (Vercel Next.js + Render.com pour WS)

---

## Notes techniques à retenir

- **Géolocalisation navigateur** : nécessite HTTPS en production (sauf localhost).
  → Si déploiement sur Vercel / Netlify, HTTPS automatique = OK.
- **Socket.IO + Vercel** : Vercel ne supporte pas les WebSockets longs nativement.
  → Stratégie recommandée : Next.js sur Vercel + service WS sur Render.com (gratuit, supporte WS).
- **MapLibre GL JS** : gratuit, fork open source de Mapbox GL JS. Pas de clé API pour tiles OSM.
- **Performance** : éviter > 100 marqueurs simultanés (lag). MVP = quelques bus suffisent.
- **Variables d'environnement** prévues :
  - `NEXT_PUBLIC_APP_URL=http://localhost:3000`
  - `NEXT_PUBLIC_DEFAULT_LAT=14.6928` (Dakar)
  - `NEXT_PUBLIC_DEFAULT_LNG=-17.4467`
  - `NEXT_PUBLIC_DEFAULT_ZOOM=12`
  - `NEXT_PUBLIC_WS_URL=http://localhost:3003` (service transport-service)
- **Anti-flash dark mode** : script inline dans `<head>` (pattern Cogne Bi) — à inclure si mode sombre validé.
- **Timezone utilisateur** : Atlantic/Reykjavik (UTC+0 toute l'année).

---

## Historique des sessions

### Session 1 — 2026-08-17 — Étape 1 : setup + carte plein écran

**Décisions utilisateur** (reprises depuis plus haut) :
- Mode couleur : toggle Clair ET Sombre (les deux).
- Langue UI : français uniquement (Wolof possible plus tard).
- Approche : le plus proche possible d'une app finie/déployée dès la création.
- Démarrage : mettre et afficher la carte d'abord.
- Délégation : les choix restants (style, typo, lignes, MVP, PWA, plan) sont laissés à l'assistant.

**Décisions assistant (par délégation)** :
- Style visuel : Wolof warm — terracotta `#C2410C` + ocre `#D4A017` + sable crème.
- Typographie : Manrope (corps) + Outfit (titres), via `next/font/google`.
- Lignes (étape 3) : 3 lignes fictives de Dakar.
- Périmètre MVP : standard.
- PWA : à l'étape polish.
- Plan : étapes courtes visibles (8 étapes).

**Travail réalisé** :
- ✅ Initialisation projet fullstack via `init-fullstack.sh` (Next.js 16.1.1 + Tailwind 4 + shadcn/ui complet).
- ✅ Installation des dépendances : `maplibre-gl@5.24.0`, `socket.io-client@4.8.3`.
- ✅ Création de la structure de dossiers :
  - `src/types/` (types partagés)
  - `src/lib/` (config carte + utils)
  - `src/data/` (mock data, plus tard)
  - `src/hooks/` (déjà `use-mobile`, `use-toast` ; on ajoutera `use-geolocation`, `use-transport`, `use-lignes`)
  - `src/components/carte/` (carte-principale.tsx)
  - `src/components/overlays/` (barre-superieure.tsx, bouton-theme.tsx)
- ✅ Création du fichier `.env.local` avec variables Dakar + URL WS (placeholder).
- ✅ Création des types TypeScript (`src/types/index.ts`) : Position, Arret, Ligne, Bus, Utilisateur.
- ✅ Création de la config MapLibre (`src/lib/map-config.ts`) :
  - Centre par défaut Dakar (14.6928, -17.4467), zoom 12.
  - Bornes géographiques autour de Dakar (`BORNES_DAKAR`).
  - Fonction `genererStyleCarte(variant)` qui génère le style MapLibre clair/sombre.
  - Tuiles raster CartoDB (light_all / dark_all) — gratuites, sans clé API.
  - ⚠️ **Bug corrigé** : MapLibre ne supporte pas la syntaxe Leaflet `{a-d}`.
    Il faut passer un TABLEAU d'URLs à `tiles` (une URL par sous-domaine a/b/c/d).
- ✅ Mise à jour de `src/app/globals.css` :
  - Palette Wolof Warm complète (clair + sombre) en oklch.
  - Variables `--font-manrope` et `--font-outfit`.
  - Classe `.carte-plein-ecran` (absolute, 100vw × 100dvh pour mobile).
  - `html, body` en `height: 100%` pour que la carte occupe tout l'écran.
- ✅ Création du `FournisseurDeTheme` (`src/components/fournisseur-de-theme.tsx`)
  qui enveloppe next-themes.
- ✅ Mise à jour de `src/app/layout.tsx` :
  - Import Manrope + Outfit via `next/font/google`.
  - `<html lang="fr">` + `suppressHydrationWarning`.
  - Script anti-flash inline dans `<head>` (lit `localStorage.theme` et ajoute
    `.dark` avant le rendu React). Pattern Cogne Bi repris.
  - `<FournisseurDeTheme attribute="class" defaultTheme="system" enableSystem>`.
  - Métadonnées YOONWII (title, description, OpenGraph, Twitter).
  - `viewport` mobile-first (no-zoom, theme-color par mode).
- ✅ Création de `src/components/carte/carte-principale.tsx` :
  - Composant `'use client'` qui initialise MapLibre dans un `useEffect`.
  - Tuiles CartoDB clair/sombre selon `resolvedTheme`.
  - Bornes Dakar + zoom min 10 / max 18.
  - Contrôles : zoom (bas-droite) + échelle métrique (bas-gauche).
  - Désactive la rotation 3D (vue 2D pour MVP).
  - `setStyle()` quand le thème change → bascule clair/sombre de la carte.
  - Chargement dynamique `ssr: false` depuis `page.tsx` (MapLibre utilise `window`).
- ✅ Création de `src/components/overlays/bouton-theme.tsx` :
  - Bouton qui bascule entre clair/sombre via `setTheme()`.
  - Icône Soleil (visible en sombre → passer en clair) + Lune.
  - Gestion de l'hydratation (placeholder pendant que `resolvedTheme` est undefined).
- ✅ Création de `src/components/overlays/barre-superieure.tsx` :
  - Header overlay (absolute, top-0, z-30).
  - Logo YOONWII (icône Bus + texte) avec classe `font-display` (Outfit).
  - Placeholder barre de recherche (cachée sur mobile).
  - Bouton thème à droite.
- ✅ Mise à jour de `src/app/page.tsx` :
  - Layout : `<main>` plein écran + `<CartePrincipale>` + `<BarreSuperieure>`.
  - Loading state pour la carte (spinner + texte "Chargement de la carte...").

**Vérification (agent-browser)** :
- ✅ Page charge sans erreur (200 OK).
- ✅ Carte MapLibre rendue (région "Map", boutons "Zoom in" / "Zoom out", lien "MapLibre").
- ✅ Bouton "Passer en mode sombre" fonctionnel → bascule les tuiles CartoDB light → dark.
- ✅ Aucune erreur dans la console après correction du bug `{a-d}`.
- ✅ ESLint : 0 erreur, 0 warning.
- ✅ Captures sauvegardées :
  - `/home/z/my-project/download/etape1-carte-clair-fixed.png`
  - `/home/z/my-project/download/etape1-carte-sombre-fixed.png`
  - `/home/z/my-project/download/etape1-full.png`

**Bugs rencontrés et résolus** :
1. **MapLibre + Leaflet syntax** : la syntaxe `{a-d}` (Leaflet) ne fonctionne
   pas dans MapLibre. → remplacée par un tableau d'URLs `[a, b, c, d]`.
   Leçon à retenir pour la suite : toujours vérifier la doc MapLibre Style Spec
   plutôt que de copier des exemples Leaflet.

**Plan prochaine session (étape 2)** :
- Hook `use-geolocation` (`navigator.geolocation.watchPosition`).
- Composant `MarqueurUtilisateur` (point bleu pulsant) sur la carte.
- Bouton "recentrer sur moi" (overlay en haut à droite, sous le bouton thème).
- Gestion permission refusée (toast d'information).
- Fallback : si pas de géoloc, centrer sur Dakar par défaut.

---

### Session 2 — 2026-08-17 — Étape 2 : géolocalisation + vue continentale

**Décision utilisateur** :
- L'utilisateur veut pouvoir dézoomer pour voir le continent africain (données géographiques réelles) avec un point sur sa position réelle.
- Donc : retirer les `maxBounds` sur Dakar, élargir le zoom min, et implémenter la géoloc réelle.

**Travail réalisé** :
- ✅ Modification de `src/lib/map-config.ts` :
  - Renommé `BORNES_DAKAR` → `BORNES_MONDE` (bornes monde entier -180..180 / -80..80).
  - Commenté la décision utilisateur (vue continentale).
- ✅ Création du hook `src/hooks/use-geolocation.ts` :
  - `watchPosition` avec `enableHighAccuracy: true`, timeout 10s, maxAge 5s.
  - États : `inactif` | `en-cours` | `succes` | `erreur` | `refuse`.
  - Messages d'erreur traduits en français (PERMISSION_DENIED, POSITION_UNAVAILABLE, TIMEOUT).
  - Cleanup automatique au démontage (`clearWatch`).
- ✅ Création du composant `src/components/carte/marqueur-utilisateur.tsx` :
  - DOM marker MapLibre (pas un layer) pour permettre animations CSS.
  - Structure : `__halo` (anneau bleu pulsant) + `__point` (cercle bleu plein bordé blanc).
  - Caché tant qu'aucune position acquise.
  - Mise à jour via `marker.setLngLat()` quand la position change.
- ✅ Création du composant `src/components/overlays/bouton-recentrer.tsx` :
  - Bouton flottant circulaire (top-20 right-4, z-30).
  - 4 états visuels : inactif (Locate), en-cours (Loader2 spin), succes (LocateFixed), erreur/refusé (AlertCircle + variant destructive).
  - Tooltip avec label dynamique en français.
- ✅ Ajout du CSS du marqueur dans `src/app/globals.css` :
  - `.marqueur-utilisateur` + `__point` + `__halo`.
  - Animation `@keyframes yoonwii-pulse` (halo qui s'étend et disparaît en 2s infinite).
- ✅ Refonte de `src/components/carte/carte-principale.tsx` :
  - `minZoom` abaissé de 10 à 2 (niveau continent).
  - `maxBounds` monde entier.
  - Intégration du hook `useGeolocation`.
  - Intégration du composant `MarqueurUtilisateur` (s'affiche quand position + carte prêtes).
  - Intégration du composant `BoutonRecentrer` (gererRecentrer = flyTo zoom 15, 1.5s).
  - State `carte` ajouté (en plus du ref) pour respecter la règle `react-hooks/refs` de ESLint (interdit de lire `ref.current` pendant le render).
  - `genererStyleCarte` déplacée dans le fichier (au lieu de l'importer de `map-config.ts`).
  - Tuiles CartoDB simplifiées : URL unique (sans sous-domaine `{a-d}` ni tableau d'URLs) — plus robuste.

**Bugs rencontrés et résolus** :
1. **ESLint react-hooks/refs** : on ne peut pas lire `carteRef.current` pendant le render.
   → Solution : utiliser un state `carte` (en plus du ref) qui bascule quand la carte est chargée.
2. **Runtime TypeError "Cannot read properties of null (reading '0')"** :
   - Apparaissait à la création de `new maplibregl.Map({ ... language: 'fr' ... })`.
   - `language` n'est PAS une option du constructeur MapLibre v5, c'est une méthode `setLanguage()`.
   - Mais surtout, `maxBounds: BORNES_MONDE` avec `BORNES_MONDE` importé causait une erreur interne à MapLibre.
   - → Solution : retirer l'option `language`, simplifier `maxBounds` (en fin de compte on l'a retiré complètement pour laisser l'utilisateur explorer tout le monde), et simplifier le style (URL tuile unique sans sous-domaine).
3. **Permission géoloc refusée par défaut dans agent-browser** :
   - `navigator.geolocation.watchPosition` retourne `PERMISSION_DENIED` même après `agent-browser set geo`.
   - → Solution pour les tests : mocker `navigator.geolocation.getCurrentPosition` et `watchPosition` via `agent-browser eval` avant de cliquer sur "Me localiser".

**Vérification (agent-browser)** :
- ✅ Page charge sans erreur runtime après corrections.
- ✅ Carte MapLibre rendue, contrôles zoom/échelle visibles.
- ✅ Bouton "Me localiser" présent au chargement (statut inactif).
- ✅ Après mock géoloc + clic bouton : position reçue (Dakar 14.6928, -17.4467, accuracy 25m).
- ✅ Bouton bascule en "Recentrer sur ma position" (icône LocateFixed).
- ✅ Clic sur recentrer → animation `flyTo` (zoom 15) exécutée.
- ✅ Bascule clair/sombre fonctionne (style de carte mis à jour via `setStyle`).
- ✅ Dézoom possible jusqu'au niveau 2 (vue continentale, Afrique visible).
- ✅ ESLint : 0 erreur, 0 warning.
- ✅ Captures sauvegardées :
  - `/home/z/my-project/download/etape2-geoloc.png`
  - `/home/z/my-project/download/etape2-recentre.png`
  - `/home/z/my-project/download/etape2-sombre.png`
  - `/home/z/my-project/download/etape2-dezoom-afrique.png`

**Plan prochaine session (étape 3)** :
- Créer `src/data/mock-data.ts` : 3 lignes fictives de Dakar (avec arrêts ordonnés).
- Créer la route API `GET /api/lignes` qui renvoie le mock.
- Créer le hook `use-lignes` qui fetch les lignes côté client.
- Composant `ItineraireLigne` : polyline couleur de la ligne reliant les arrêts.
- Composant `ArretBus` : marqueurs des arrêts sur la carte.
