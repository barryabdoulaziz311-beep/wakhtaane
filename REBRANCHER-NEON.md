# REBRANCHER (ou débrancher) la base Neon sur ta version locale

> Le mémo « au cas où » que tu as demandé. Rappel du principe : la base Neon
> sert à la version EN LIGNE (Netlify) — elle reste branchée LÀ-BAS, on n'y
> touche jamais depuis le local. Ta version locale travaille avec un simple
> FICHIER SQLite (`prisma/db/custom_wakhtaane.db`). Les deux mondes sont
> totalement indépendants : tester un exo en local ne peut plus jamais
> toucher aux données en ligne.

## État actuel (v2.13) : DÉBRANCHÉ ✓

Ton zip local contient déjà un `.env` prêt :

```dotenv
DATABASE_URL="file:./db/custom_wakhtaane.db"
JWT_SECRET="change-moi-en-dev-une-longue-chaine-aleatoire"
```

Et `prisma/schema.prisma` est sur `provider = "sqlite"`. Résultat : plus
aucune requête ne sort de ta machine, ça marche sans internet, et l'erreur
`Can't reach database server at ep-lingering-fire-…neon.tech` ne peut plus
se produire.

## Rebrancher Neon plus tard (relire la base de la version en ligne)

Si un jour tu veux que ton local lise/écrive dans la base de PROD :

1. `prisma/schema.prisma` → remplace la ligne du provider :
   `provider = "postgresql"` (une ligne, rien d'autre) ;
2. `.env` → remplace `DATABASE_URL` par l'URL Neon (la même que dans les
   variables Netlify) :
   ```dotenv
   DATABASE_URL="postgresql://…@ep-lingering-fire-…neon.tech/…?sslmode=require"
   ```
3. `bun run db:generate` — ⚠️ CE script RÉGÉNÈRE le client Prisma pour
   PostgreSQL : c'est LUI qui décide vraiment du branchement (le `.env` seul
   ne suffit pas tant que le client généré attend SQLite) ;
4. `bun run dev`. Si la base dort (palier gratuit Neon : elle s'endort après
   ~5 min sans activité), la première page peut mettre quelques secondes ou
   échouer une fois — ouvre [console.neon.tech](https://console.neon.tech)
   pour la réveiller, puis réessaie.

**Pas de `db:push` au rebranchement** : la base Neon a déjà toutes ses
tables (c'est celle de la prod). Un push ne servirait qu'à appliquer le
schéma — inutile tant que le dépôt en ligne est à jour.

## Re-débrancher (revenir au SQLite local)

Les mêmes gestes dans l'autre sens :

1. `prisma/schema.prisma` → `provider = "sqlite"` ;
2. `.env` → `DATABASE_URL="file:./db/custom_wakhtaane.db"` ;
3. `bun run db:generate` (le client repasse en mode SQLite) ;
4. `bun run dev`.

Ton fichier `prisma/db/custom_wakhtaane.db` a gardé toutes tes données
locales pendant ce temps — rien n'est perdu dans un sens comme dans l'autre.

## ⚠️ Le piège à connaître (celui qui t'a coûté l'erreur Neon)

Le client Prisma GÉNÉRÉ (`src/generated/prisma/`) est compilé pour UN type
de base. Changer le `.env` sans régénérer → il continue d'appeler
PostgreSQL/Neon avec une URL SQLite (ou l'inverse). **Toujours terminer par
`bun run db:generate`** après avoir touché au provider ou à l'URL. (C'est
exactement ce qui s'était passé : ton client local attendait Neon alors que
tu développes en SQLite — l'incident documenté en v2.8, définitivement réglé
par le `.env` livré dans ce zip.)
