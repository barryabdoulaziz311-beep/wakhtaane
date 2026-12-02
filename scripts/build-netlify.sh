#!/usr/bin/env bash
# ============================================================================
#  BUILD-NETLIFY.SH — ⚡(v2.5) le script de build pour Netlify
#  ⚡(v2.8) rendu AUTO-RÉPARANT + `prisma db push` pour la BDD de prod
# ----------------------------------------------------------------------------
#  Pourquoi un script ?
#  En dev, la base est SQLite (fichier local) ; en prod (Netlify), c'est
#  PostgreSQL. Or Prisma exige que le `provider` du schéma soit EN DUR dans
#  prisma/schema.prisma (il n'accepte pas env("...") pour ce champ).
#
#  La solution : le schéma reste SQLITE dans le dépôt (pour ton dev local),
#  et CE script bascule la ligne vers "postgresql" le temps du build.
#
#  ⚡(v2.8) — DEUX FIABILITÉS NOUVELLES (nées d'un vrai incident) :
#   1. AUTO-RÉPARATION au démarrage : si un précédent lancement (par mégarde
#      en local, par exemple) a laissé `provider = "postgresql"` dans le
#      schéma, on le REMET en sqlite AVANT de faire quoi que ce soit — puis
#      la bascule normale suit. Le dépôt ne peut plus « rester » cassé.
#   2. RESTAURATION à la sortie : on sauvegarde le schéma avant la bascule
#      et un `trap … EXIT` le restaure QUOI QU'IL ARRIVE (succès, échec,
#      Ctrl-C). Lancé en local par erreur, le script repart sans laisser
#      de trace. (C'est exactement ce qui a cassé le dev local de l'apprenti
#      après le premier déploiement : schéma resté en postgresql → Prisma
#      refusait l'URL `file:` du .env local.)
#   3. `prisma db push` : ⚡(v2.8) applique le schéma à la base PostgreSQL
#      de production À CHAQUE build. Indispensable depuis l'arrivée du
#      modèle VuePost : sans ça, la table manquerait en prod et l'app
#      planterait au premier comptage. Pour un changement qui ne perd pas
#      de données (nouvelle table, nouvelle colonne), c'est un no-op après
#      le premier passage.
#      ⚠️ --accept-data-loss : si un jour le schéma IMPOSE une perte (colonne
#      renommée, type changé), le push l'acceptera SANS demander — en CI un
#      prompt interactif ferait pendre le build. C'est le bon choix pour une
#      beta ; à reconsidérer le jour où il y a de vraies données.
#
#  Étapes :
#   0. auto-réparation (postgresql → sqlite) + sauvegarde du schéma
#   1. bascule sqlite → postgresql + piège de restauration
#   2. installation des dépendances (bun si dispo, sinon npm)
#   3. prisma db push  → la BDD de prod reçoit le schéma à jour
#   4. prisma generate → régénère le client Typé pour PostgreSQL
#   5. next build      → compile l'app + ses API routes
# ============================================================================
set -euo pipefail

# --- 0. ⚡(v2.8) AUTO-RÉPARATION : repartir d'un schéma propre -------------
if grep -q 'provider = "postgresql"' prisma/schema.prisma; then
  echo "==> [0/5] Schéma trouvé en postgresql (restant d'un ancien run) → remise en sqlite…"
  sed -i 's/provider = "postgresql"/provider = "sqlite"/' prisma/schema.prisma
fi

# Sauvegarde + restauration systématique à la sortie (EXIT = succès, échec,
# interruption…). Netlify buildant sur une COPIE éphémère, c'est surtout une
# protection pour les lancements accidentels en local.
cp prisma/schema.prisma prisma/schema.prisma.avant-build
restaurer_schema() {
  mv -f prisma/schema.prisma.avant-build prisma/schema.prisma
  echo "==> Schéma Prisma restauré en sqlite (état du dépôt inchangé)."
}
trap restaurer_schema EXIT

echo "==> [1/5] Bascule du schéma Prisma vers PostgreSQL (prod)…"
sed -i 's/provider = "sqlite"/provider = "postgresql"/' prisma/schema.prisma
echo "    (le temps du build uniquement — piège EXIT en place pour restaurer)"

echo "==> [2/5] Installation des dépendances…"
if command -v bun >/dev/null 2>&1; then
  echo "    (bun détecté)"
  bun install
else
  echo "    (bun absent — npm)"
  npm install --legacy-peer-deps
fi

echo "==> [3/5] Application du schéma à la BDD PostgreSQL (prisma db push)…"
# ⚡(v2.8) —DATABASE_URL vient des variables d'environnement Netlify.
# Additive (nouvelle table VuePost + colonne vues) : aucun dégât possible ;
# les fois suivantes, Prisma répond « already in sync » et passe.
if command -v bun >/dev/null 2>&1; then
  bunx prisma db push --skip-generate --accept-data-loss
else
  npx prisma db push --skip-generate --accept-data-loss
fi

echo "==> [4/5] Génération du client Prisma (PostgreSQL)…"
if command -v bun >/dev/null 2>&1; then
  bun run db:generate
else
  npx prisma generate
fi

echo "==> [5/5] Build Next.js…"
if command -v bun >/dev/null 2>&1; then
  bun run build
else
  npx next build
fi

echo "==> Build terminé — le schéma et la BDD de prod sont à jour."
