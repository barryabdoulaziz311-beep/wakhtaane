# 🔧 Corrections build Netlify — Wakhtâane (v2.7)

## Ce qui cassait le build (la dernière étape seulement !)

Ton log Netlify s'arrête à `Running TypeScript ...` — tout le reste avait
RÉUSSI : dépendances, bascule PostgreSQL, `prisma generate`, compilation
(6,4 s). Seul le **type-check** final échouait, et voici pourquoi :

`next build` fait deux choses distinctes :

1. **La compilation** : elle part des pages de `src/app/` et suit les
   imports. Tes archives (`Dossier/`, le dossier extrait
   `Wakhtaane actu v2.3 .zip/`) ne sont importées par personne → jamais
   compilées → aucun problème.
2. **Le type-check** : il s'applique à TOUT le périmètre du `tsconfig.json`
   — et l'ancien disait `"include": ["**/*.ts", "**/*.tsx"]`, autrement
   dit « tous les fichiers .ts/.tsx du repo », **y compris les 273 fichiers
   d'archives**. Or ces archives importent `@/components/layout/layout-feed`,
   et l'alias `@/` pointe vers le `src/` **vivant** — donc leurs vieilles
   props (`postsInitiaux`) ne matchent plus l'API actuelle
   (`elementsInitiaux` depuis la v2.4) → erreur.

## Les 3 corrections (testées : build complet ✅)

J'ai cloné ton repo GitHub tel quel, appliqué ces corrections, et relancé
**le pipeline exact de Netlify** (`bash scripts/build-netlify.sh`) :
compilation + type-check + génération des routes → **« Build terminé ✅ »**.

### 1. Remplace `tsconfig.json` (à la racine du projet)

C'est le cœur de la correction. Au lieu d'exclure les archives une par une
(le build cassait à nouveau dès la 2e archive : `Wakhtaane actu v2.3 .zip`),
le périmètre du type-check est maintenant restreint **au code vivant** :
`src/`, `scripts/`, et les fichiers `.ts` de la racine. Tes archives
peuvent dormir dans le repo : elles ne seront **plus jamais type-checkées**,
où qu'elles soient.

### 2. Remplace `src/components/layout/layout-feed1.tsx`

Une sauvegarde numérotée contenant un auto-import accidentel
`import { div } from "framer-motion/client"` (paquet jamais installé,
import jamais utilisé — les `<div>` du fichier sont du JSX natif).
La ligne est retirée, le fichier reste.

### 3. Supprime les 3 composants ui cassés

`chart.tsx`, `calendar.tsx`, `resizable.tsx` ont été générés par
`shadcn add` pour d'anciennes versions de recharts / react-day-picker /
react-resizable-panels — ils ne compilent plus contre les versions actuelles
de ton `package.json`, et rien ne les importe.

## Envoie sur GitHub

Depuis la racine de ton projet local :

```bash
# Copie d'abord les 2 fichiers de ce dossier par-dessus les tiens
# (tsconfig.json à la racine, layout-feed1.tsx dans src/components/layout/)

git rm src/components/ui/chart.tsx src/components/ui/calendar.tsx src/components/ui/resizable.tsx
git add -A
git commit -m "Fix build Netlify : type-check restreint au code vivant (v2.7)"
git push
```

Netlify redéploie tout seul au push → le build passe → **ton site est en
ligne** sur ton URL `*.netlify.app`.

## Notes

- Si tu avais déjà appliqué des corrections locales (exclusion de dossiers
  dans le tsconfig…) : remplace quand même par ce `tsconfig.json`, c'est la
  version définitive — elle couvre aussi les archives futures.
- Les 2 gros zips (`Wakhtaane actu v2.3 .zip.zip` 27 Mo,
  `wakhtaane-etape-interactions exo (2.1).zip` 5 Mo) ne cassent rien —
  ils alourdissent seulement les clones git. Tu peux les retirer du repo
  un jour avec `git rm` si tu veux.
- Le warning `Encountered unexpected file in NFT list` dans ton log n'est
  PAS bloquant : c'est Turbopack qui remarque que le client Prisma généré
  fait des accès fichiers dynamiques. Il n'empêche pas le build.
