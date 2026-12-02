# LISEZ-MOI — Mise à jour v2.8 (reprise locale + vues + onglets profil + thème)

Cette mise à jour règle **ton problème de lancement local** et ajoute trois
choses que tu avais demandées : les **compteurs de vues**, les **onglets
Commentaires / Reposts du profil**, et la **barre gauche du feed** enfin
identifiée comme TON exercice (exo 9, enrichi).

---

## 1. Ce que contient cette mise à jour

| Chantier | En deux mots |
|---|---|
| **Dev local réparé** | Ton `prisma/schema.prisma` local était resté sur `provider = "postgresql"` (séquelle du premier build Netlify) → Prisma refusait ton URL SQLite. Le schéma repart en `sqlite`, et `scripts/build-netlify.sh` devient **auto-réparant** (il se remet en sqlite tout seul et se restaime à la sortie, quoi qu'il arrive). |
| **Erreur console `<script>`** | next-themes (0.4.6, dernière version, sans correctif) rend un `<script>` depuis un composant client — React 19.2 l'interdit. Il est remplacé par **notre propre `FournisseurTheme`** (~90 lignes commentées, zéro dépendance) + un mini-script anti-flash rendu côté serveur dans `layout.tsx`. |
| **Compteurs de vues** | Une vue = la publication reste **affichée à l'écran (50 %) pendant 1 seconde** — voir suffit, cliquer compte aussi. **Une seule fois par personne et par post** (table `VuePost` avec contrainte unique : c'est la BDD qui empêche les doubles comptes). Affiché sur les cartes du fil, la page détail, et en total sur le profil. |
| **Onglets du profil** | « Commentaires » et « Reposts » affichent de vraies listes (plus de « Bientôt disponible »). L'onglet « Aimés » reste **TON exercice 10**. |
| **Bug d'affichage corrigé** | La mention « Cette publication cite un post qui n'existe plus » apparaissait sous CHAQUE post sans citation (y compris sur le site en ligne) — le sérialiseur ne distinguait pas « pas une citation » de « citation supprimée ». Corrigé. |
| **Exo 9 enrichi** | C'est LUI la « barre gauche de la page d'actualité » que tu visais : snippet d'intégration, pièges, déconnexion. L'exo 13 (colonne gauche du profil) devient une variante. |

Tous les détails, fichier par fichier : `CHANGELOG.md` → entrée **v2.8**.

---

## 2. Comment appliquer la mise à jour (5 minutes)

Depuis la racine de ton projet local (VSCode) :

```bash
# 0. (si tu as des modifications en cours) git status → commit ou stash

# 1. Extraire le zip PAR-DESSUS le projet : chaque fichier remplace l'ancien
#    (les chemins dans le zip sont les chemins réels du projet)

# 2. Réinstaller les dépendances
bun install          # retire next-themes, aligne Next sur 16.4.6

# 3. Appliquer le nouveau schéma à TA base SQLite locale
#    (ajoute la colonne vues + la table VuePost — TES données sont conservées)
bun run db:push

# 4. (facultatif) Repartir sur des données de démo fraîches avec les vues
#    ⚠️ réinitialise les tables (dev seulement !)
# bun run db:seed

# 5. Lancer
bun run dev
```

### Vérifie ton `.env` (racine du projet)

Il doit contenir (c'est probablement déjà le cas) :

```
DATABASE_URL="file:./db/custom_wakhtaane.db"
JWT_SECRET="n'importe quelle longue chaîne en dev"
JWT_EXPIRES_IN="7d"
```

Si ta ligne `DATABASE_URL` pointe déjà vers un fichier `file:...` → ne touche
à rien, `db:push` s'occupe du reste.

---

## 3. Une fois que ça marche en local : repasser en ligne

```bash
git add .
git commit -m "v2.8 : reprise locale, vues, onglets profil, thème maison"
git push
```

Netlify redéploie tout seul. **Nouveau en v2.8** : le build applique
maintenant le schéma à la base PostgreSQL de production (`prisma db push`
intégré au script) — la table `VuePost` et la colonne `vues` y seront créées
automatiquement, tu n'as rien à faire côté base de prod.

---

## 4. Fichiers du zip

| Fichier | État |
|---|---|
| `prisma/schema.prisma` | modifié — `Post.vues` + modèle `VuePost` |
| `scripts/build-netlify.sh` | modifié — auto-réparation + restauration + `db push` prod |
| `scripts/seed.ts` | modifié — vues de démo + lignes VuePost |
| `package.json` + `bun.lock` | modifiés — next-themes retiré, Next 16.4.6 |
| `src/components/fournisseur-theme.tsx` | RÉÉCRIT — gestionnaire de thème maison |
| `src/components/layout/bouton-theme.tsx` | modifié — import du hook maison |
| `src/components/ui/sonner.tsx` | modifié — import du hook maison |
| `src/app/layout.tsx` | modifié — mini-script anti-flash (serveur) |
| `src/app/globals.css` | modifié — commentaire à jour |
| `src/types/index.ts` | modifié — `nbVues`, `CommentaireProfil`, onglets profil |
| `src/lib/serialisation-post.ts` | modifié — `nbVues` + correctif citation (3 cas) |
| `src/app/api/posts/[id]/vue/route.ts` | **NOUVEAU** — enregistre une vue (dédoublonnée) |
| `src/hooks/use-enregistrer-vue.ts` | **NOUVEAU** — compte la vue après 1 s d'affichage |
| `src/components/posts/carte-post.tsx` | modifié — compteur de vues branché |
| `src/components/posts/carte-post-detaillee.tsx` | modifié — compteur de vues branché |
| `src/app/profil/[pseudo]/page.tsx` | modifié — charge commentaires + reposts + total vues |
| `src/components/profil/page-profil-client.tsx` | modifié — transmet les nouvelles données |
| `src/components/profil/contenu-onglet-profil.tsx` | RÉÉCRIT — onglets Commentaires / Reposts |
| `src/components/profil/bandeau-profil.tsx` | modifié — « X vues » dans les compteurs |
| `EXERCICES-PRATIQUE.md` | modifié — exo 9 enrichi, exo 13 en variante, tableaux à jour |
| `CHANGELOG.md` | modifié — entrée v2.8 complète |
| `LISEZ-MOI-V2.8.md` | ce fichier |

---

## 5. Comment tester les vues en 30 secondes

1. Connecte-toi en **awa** (`motdepasse123`).
2. Ouvre le fil : les compteurs de vues s'affichent (34, 12, 21, 47…).
3. Reste 1 seconde devant le post « Journée code… » de Moussa → le compteur
   passe de 21 à **22** (ta vue, comptée une fois).
4. Actualise, re-scrolle devant le même post → il **reste à 22** (le registre
   VuePost bloque le double comptage — c'est la BDD qui décide).
5. Ouvre `/profil/awa` → la ligne des compteurs montre **« 46 vues »**
   (la somme des vues de ses publications).
6. Va sur le profil de moussa → onglet **Commentaires** (son commentaire avec
   le lien vers le post parent) et onglet **Reposts** (« X a repartagé »,
   même rendu que le fil).

Bon code — et bonne reprise du projet en local !
