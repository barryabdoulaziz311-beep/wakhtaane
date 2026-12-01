# Wakhtâane — Projet réparé, livré en .zip

> Date de livraison : 2026-11-10 · Détail complet des réparations : `worklog.md` (session 2) · Installation détaillée : `GUIDE-INSTALLATION-COMPLET.md`

## Démarrage rapide (Bun)

```bash
bun install          # installe les dépendances (package.json réparé + bun.lock)
bun run db:push      # applique le schéma Prisma + régénère le client (src/generated/prisma)
bun run dev          # démarre → http://localhost:3000
```

Le fichier `.env` est déjà inclus et prêt pour le dev (SQLite). La base `db/custom.db`
est fournie avec les données de test :

| Champ | Valeur |
|---|---|
| Pseudo | `fatou` |
| Mot de passe | `wakhtaane123` |

Pour repartir d'une base vierge : `rm db/custom.db && bun run db:push`.

## Contenu de l'archive

```
wakhtaane/
├── (racine)                  ← LE PROJET RÉPARÉ : c'est ici qu'on lance bun install / dev
│   ├── src/  prisma/  public/  db/  .env  package.json  bun.lock …
│   ├── GUIDE-INSTALLATION-COMPLET.md   guide pas-à-pas (install, architecture, déploiement)
│   ├── CARTOGRAPHIE.md                  carte des fichiers et de qui importe qui
│   ├── worklog.md                       journal de bord (toutes les sessions)
│   ├── scripts/test-e2e-wakhtaane.py    test de bout en bout rejouable (10 vérifications)
│   └── captures/                        captures d'écran du parcours réparé
└── Dossier/                   ← ARCHIVES, ne pas confondre avec la racine
    ├── archives-yoonwii/               documents de l'ancien projet YOONWII (hors périmètre)
    ├── Nouveaux/                       snapshots historiques « Etape 2 v2 », « Etape 3 v3 »
    └── ancienne-version-session-1/     copie complète de la version d'août (historique)
```

## Ce qui empêchait le projet de démarrer (résumé)

1. `package.json` amputé : `jsonwebtoken`, `bcryptjs`, `vaul`, `sharp` et ~28 paquets
   `@radix-ui/*` manquaient → imports impossibles.
2. Client Prisma avec binaires **Windows** → inutilisable ailleurs.
3. Binaires de base de données absents + chemins figés.
4. 10 bugs de code (JSX invalide, fonctions serveur appelées dans des composants
   client, status HTTP inversés, bouton « + » qui ne pouvait pas s'ouvrir…).

Et lors de la préparation de la livraison, 3 derniers correctifs de portabilité :

5. `.env` : chemin absolu du poste de développement remplacé par un chemin relatif
   portable (`file:../db/custom.db`).
6. `src/lib/db.ts` : le chemin SQLite est maintenant calculé en absolu au démarrage
   (Prisma résout les chemins relatifs par rapport au client généré, pas la racine).
7. `src/lib/auth.ts` : le cookie `Secure` n'est plus posé qu'en production — sinon la
   connexion ne « tenait » pas en dev sur une URL http simple.

## Non inclus dans le zip (volontairement)

- `node_modules/` et `.next/` : régénérés par `bun install` / `bun run dev`.
- `src/generated/prisma/` : régénéré par `bun run db:push` (contient des binaires
  propres à chaque système d'exploitation).
- `package-lock.json` (npm) : obsolète, remplacé par `bun.lock`.
- `prisma.config.ts` : exigeait le paquet `dotenv` (non installé) ; le projet
  fonctionne sans lui.

## Vérification effectuée avant livraison

- Test de bout en bout automatisé : **10/10** (proxy, inscription, connexion par
  pseudo, upload d'image, publications, feed, profil, déconnexion, 401
  anti-énumération) — rejouable via `python3 scripts/test-e2e-wakhtaane.py`.
- ESLint : 0 erreur, 0 warning.
