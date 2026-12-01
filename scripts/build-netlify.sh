#!/usr/bin/env bash
# ============================================================================
#  BUILD-NETLIFY.SH — ⚡(v2.5) le script de build pour Netlify
# ----------------------------------------------------------------------------
#  Pourquoi un script ?
#  En dev, la base est SQLite (fichier local) ; en prod (Netlify), c'est
#  PostgreSQL. Or Prisma exige que le `provider` du schéma soit EN DUR dans
#  prisma/schema.prisma (il n'accepte pas env("...") pour ce champ).
#
#  La solution : le schéma reste SQLite dans le dépôt (pour ton dev local),
#  et CE script bascule la ligne vers "postgresql" sur le serveur de build
#  Netlify — où la modification ne touche qu'une COPIE du dépôt (le clone
#  du build). Ton fichier local n'est jamais impacté.
#
#  Étapes :
#   1. provider sqlite → postgresql (sed : substitution de texte en place)
#   2. installation des dépendances (bun si dispo, sinon npm)
#   3. prisma generate → régénère le client Typé pour PostgreSQL
#   4. next build → compile l'app + ses API routes
#
#  La base elle-même (tables) est créée une seule fois avec `prisma db push`
#  depuis ta machine — voir GUIDE-DEPLOIEMENT-NETLIFY.md, étape « première
#  migration ». Ce script n'a pas besoin de la BDD pour builder : les pages
#  sont rendues dynamiquement à l'exécution (elles lisent les cookies).
# ============================================================================
set -euo pipefail

echo "==> [1/4] Bascule du schéma Prisma vers PostgreSQL (prod)..."
sed -i 's/provider = "sqlite"/provider = "postgresql"/' prisma/schema.prisma
echo "    (uniquement sur la copie de build — ton schéma local reste SQLite)"

echo "==> [2/4] Installation des dépendances..."
if command -v bun >/dev/null 2>&1; then
  echo "    (bun détecté)"
  bun install
else
  echo "    (bun absent — npm)"
  npm install --legacy-peer-deps
fi

echo "==> [3/4] Génération du client Prisma (PostgreSQL)..."
if command -v bun >/dev/null 2>&1; then
  bun run db:generate
else
  npx prisma generate
fi

echo "==> [4/4] Build Next.js..."
if command -v bun >/dev/null 2>&1; then
  bun run build
else
  npx next build
fi

echo "==> Build terminé ✅"
