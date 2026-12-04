# TODO — Reprendre ma version locale, déployer la v2.13, puis écrire l'exo 14

> Le plan que tu as demandé, mis à jour pour la v2.13 : **quoi faire d'abord,
> quoi écrire ensuite**. Suis les étapes dans l'ordre, en cochant au fur et à
> mesure. Compte ~40 minutes pour tout, l'exo 14 non compris.
>
> Les documents complémentaires : `LISEZ-MOI-V2.13.md` (les explications —
> comment font les autres pour le 👎, comment marchent les notifications…),
> `MISES-A-JOUR-DEPUIS-V2.3.md` (le parcours complet des versions) et
> `EXERCICES-PRATIQUE.md` (l'exo 14 détaillé).

```
ÉTAPE 0  Sauvegarder mon dossier actuel            (2 min)   ☐
ÉTAPE 1  Installer la v2.13 locale                 (10 min)  ☐
ÉTAPE 2  Migrer la base (Notification + Desaime)   (3 min)   ☐
ÉTAPE 3  Vérifier les nouveautés v2.13             (7 min)   ☐
ÉTAPE 4  Corriger MON exo 10 (3 lignes)            (5 min)   ☐
ÉTAPE 5  Mettre la version EN LIGNE à jour         (10 min)  ☐
ÉTAPE 6  L'exo 14 : le modal « Aimé par »          (à toi !) ☐
ÉTAPE 7  Ensuite : exos 12, 13, pages statiques…   (à toi)   ☐
+  Neon débranché d'office (et REBRANCHER-NEON.md au cas où)
```

---

## ÉTAPE 0 — Sauvegarder mon dossier actuel (2 min)

- [ ] **0.1** Ferme le terminal où tourne `bun run dev` (Ctrl-C).
- [ ] **0.2** Renomme ton dossier projet actuel en `wakhtaane-backup-avant-v2.13`.
      On n'y touche plus : c'est ta sécurité (il contient TA tentative de
      l'exo 10 — va la relire pour l'étape 4 !).

## ÉTAPE 1 — Installer la v2.13 locale (10 min)

- [ ] **1.1** Extrais `wakhtaane-v2.13-local.zip` dans un NOUVEAU dossier
      `wakhtaane`. Le projet est complet : toutes les nouveautés v2.13,
      l'onglet « Aimés » INTÉGRÉ (exo 10 clos), et **seule la fonctionnalité
      « Aimé par » reste TON exo 14**.
- [ ] **1.2** ⚡ NOUVEAUTÉ v2.13 : le zip contient déjà un **`.env` prêt pour
      le SQLite local** (`DATABASE_URL="file:./db/custom_wakhtaane.db"` +
      un `JWT_SECRET` de dev). **Neon est donc débranché dès l'extraction** —
      plus besoin d'y penser, l'erreur
      `Can't reach database server at ep-lingering-fire-…` ne peut plus se
      produire. (Si tu tiens à TES anciens secrets, recopie-les depuis le
      backup — mais garde la ligne `DATABASE_URL="file:…"`.)
- [ ] **1.3** Recopie depuis le backup, SI tu les avances : ta base de test
      `prisma/db/…​.db` (pour garder tes données) et tes exos personnels
      (pages `/explorer`, `not-found.tsx`… — fichiers NOUVEAUX, aucun
      conflit possible).
- [ ] **1.4** `bun install` (reconstruit `node_modules`), puis
      `bun run db:generate` (le client Prisma — le zip ne l'embarque pas).

## ÉTAPE 2 — Migrer la base : les 2 nouvelles tables (3 min)

La v2.13 ajoute `Notification` et `Desaime` (rien ne se perd) :

```bash
bun run db:push      # crée les nouvelles tables + régénère le client
bun run db:vues      # ⚡ nouveau : remet les compteurs de vues d'aplomb
                     #    (répond à tes « ~30 vues » : le vieux seed
                     #     gonflait les compteurs sans visiteurs réels)
bun run dev          # → http://localhost:3000
```

> Si tu n'as pas recopié d'ancienne base : `bun run db:seed` d'abord — les
> compteurs du NOUVEAU seed sont honnêtes (1 personne = 1 vue).

## ÉTAPE 3 — Vérifier les nouveautés v2.13 (7 min)

- [ ] **3.1 👍👎** Sur n'importe quel post (feed ou page détail) : clique le
      pouce bas → il devient BLEU plein ; clique le cœur → le pouce se vide
      et le cœur devient rose plein. Re-clique le cœur → retour au neutre.
      Les compteurs suivent. (C'est le pattern YouTube, expliqué dans
      LISEZ-MOI §2.)
- [ ] **3.2 🔔 Notifications** : ouvre DEUX navigateurs (ex. Chrome + Edge),
      connecte `awa` dans l'un et `moussa` dans l'autre (comptes du seed,
      mot de passe `motdepasse123`). Moussa like un post d'Awa → dans le
      navigateur d'Awa, la cloche prend un badge rouge (≤ 30 s), la page
      /notifications affiche « Moussa Diallo a aimé ta publication » et le
      badge retombe à zéro.
- [ ] **3.3 📋 Listes** : sur un profil, les compteurs « X abonnés » et
      « X abonnements » sont désormais des LIENS → les pages qui listent
      les gens (l'ancien exo 11, résolu).
- [ ] **3.4 👁 Vues** : le profil n'affiche plus de total de vues ; les
      cartes et la page détail gardent leurs compteurs — et ils ne bougent
      qu'une seule fois par personne.
- [ ] **3.5 📱 Onglets profil** : F12 → mode responsive (375 px) → la page
      profil : les 4 onglets tiennent, égaux, avec leur icône, et le trait
      teal reste visible sous l'onglet actif.
- [ ] **3.6 « Aimé par »** (page détail d'un post) : le NOMBRE de likes est
      un bouton → il ouvre le modal. Sur ta version locale il affiche
      « Exo 14 — à toi de jouer » : normal, c'est le prochain exercice.

## ÉTAPE 4 — Corriger MON exo 10 (5 min, à faire au moins une fois)

Ta tentative était bonne à ~90 % ; les deux bugs exacts sont expliqués dans
LISEZ-MOI-V2.13.md §1 (un `return` inatteignable + le `if` d'onglet
manquant). **Fais la correction TOI-MÊME dans ton backup** pour bien
l'ancrer — 3 lignes à déplacer — puis compare avec la version intégrée au
zip (`contenu-onglet-profil.tsx`, onglet `aimes`).

> La leçon à retenir : un composant est une cascade de `if → return`.
> Chaque `return` est une porte de sortie — celle de la liste était
> enfermée DANS la porte de l'état vide.

## ÉTAPE 5 — Mettre la version EN LIGNE à jour (10 min)

- [ ] **5.1** Extrais `wakhtaane-v2.13-netlify.zip` (dans un dossier
      temporaire — c'est le même projet complet, avec la solution de
      l'exo 14 en plus).
- [ ] **5.2** Copie TOUT son contenu dans ton dépôt GitHub local (le dossier
      du site Netlify), en REMPLAÇANT (pas fusionner) : les dossiers `src/`,
      `prisma/`, `scripts/` et les fichiers `.md`, `package.json`, etc.
      ⚠️ Ne copie PAS le `.env` s'il s'y trouve (sur le dépôt, les variables
      vivent dans Netlify — et un `.env` sqlite pourrait perturber le build).
- [ ] **5.3** Commit + push :
      ```bash
      git add .
      git commit -m "v2.13 : je n'aime pas, notifications, listes, vues honnetes"
      git push
      ```
- [ ] **5.4** Netlify rebuild tout seul (~3-5 min). La migration de la base
      est AUTOMATIQUE (le `prisma db push` du build crée les tables
      Notification/Desaime — aucune donnée perdue). Vérifie en ligne :
      le 👎, la cloche, les listes… et le modal « Aimé par » REMPLI
      (c'est la solution de ton futur exo 14, à observer).

## ÉTAPE 6 — L'exo 14 : le modal « Qui a aimé ? » (à TOI)

Le terrain est prêt dans ton local : le bouton-nombre de likes ouvre déjà
le modal (`modal-aimants.tsx`), il affiche « Exo 14 — à toi de jouer ».
**L'ordre d'écriture** (le détail complet + le squelette est dans
`EXERCICES-PRATIQUE.md` → EXO 14) :

1. **D'ABORD : la route API** `src/app/api/posts/[id]/aimants/route.ts` —
   c'est une copie du squelette de `/aimer` avec UNE requête différente
   (donnée dans l'énoncé). Teste-la seule dans le navigateur :
   `http://localhost:3000/api/posts/UN_ID/aimants` doit renvoyer du JSON.
2. **ENSUITE : le fetch** dans `modal-aimants.tsx` — le pattern exact est
   DÉMONTRÉ à côté : `src/components/profil/liste-utilisateurs.tsx` (la
   liste des abonnés, écrite pour toi). Mêmes états : chargement / erreur /
   liste.
3. **ENFIN : compare** avec la version en ligne (le modal y est rempli) —
   et fais un commit.

## ÉTAPE 7 — Et ensuite ? (l'ordre conseillé)

1. **Exo 12 — « Afficher plus » dans le feed** (la pagination) : terrain
   prêt dans `feed.tsx` (état `elements`, `?filtre=`, `total`). Exo de
   logique client pur.
2. **Exo 13 — la colonne gauche du profil** (ton idée !) : mise en page
   pure, mesures et pièges dans `EXERCICES-PRATIQUE.md`.
3. Les pages statiques (2, 3, 4, 6, 7, 9 : 404, pied de page, /explorer,
   /parametres, écran de chargement, colonne gauche du feed) : une soirée
   chacune, quand tu veux.
4. **Plus tard, si ça te tente** : les Web Push (les vraies notifs du
   panneau du téléphone — LISEZ-MOI §3 explique le chemin) et le temps
   réel (WebSockets) — demande, on le fera ensemble.

À chaque exo terminé : coche-le dans `EXERCICES-PRATIQUE.md` et fais un
commit — même en local.

---

## Neon : débranché d'office (et la marche arrière)

Ton `.env` local est livré en SQLite : Neon ne sert QUE la version en ligne,
comme prévu. Pour rebrancher un jour (ou re-débrancher), tout est dans
`REBRANCHER-NEON.md` — 4 lignes, rien ne s'efface jamais.

## Mémo des commandes

| Commande | À quoi ça sert |
|---|---|
| `bun run dev` | lancer l'app en local (http://localhost:3000) |
| `bun install` | installer les dépendances (après extraction du zip) |
| `bun run db:push` | appliquer le schéma à la base locale + régénérer le client |
| `bun run db:seed` | (re)créer les 3 comptes et les données de test (vues honnêtes) |
| `bun run db:vues` | ⚡ nouveau — recalculer les compteurs de vues depuis le registre |
| `bun run build` | vérifier que tout compile comme en prod |

Et pour retrouver toutes les modifications v2.13 dans le code : cherche le
marqueur `⚡(v2.13)` (dans VSCode : Ctrl+Maj+F → `v2.13`).
