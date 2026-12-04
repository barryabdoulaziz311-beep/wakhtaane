# MISES À JOUR — de TA v2.3 à la v2.12.1 (le parcours complet)

> Le fichier « à part » que tu as demandé : tout ce qui a été ajouté, changé
> et corrigé dans le projet, **étape par étape, depuis là où tu t'étais
> arrêté** (ta version « Wakhtaane actu v2.3 », celle d'où tu repars).
>
> Le détail technique fichier par fichier reste dans `CHANGELOG.md` — ici,
> c'est la vue d'ensemble, pour que tu saches ce que tu récupères sans devoir
> tout relire. Pour le PLAN D'ACTION (quoi faire d'abord, ensuite…), lis
> `TODO-DEMARRAGE.md` : les deux fichiers se complètent.

---

## En deux mots

Ta v2.3 savait déjà : publier (texte + images), liker, commenter, repartager,
citer, suivre, et ton exo 5 « Copier le lien ». Depuis, le projet est devenu
une appli complète et **déployée en ligne** : modifier/supprimer ses posts,
éditer son profil, fil fusionné posts + reposts, onglets « Pour toi /
Abonnements », compteurs de vues, thème maison sans next-themes, déploiement
Netlify + base Neon, layout des cartes repensé, et la « chasse aux bugs »
v2.12 (tes 4 signalements + la confirmation de mot de passe).

---

## La frise des versions (de la plus ancienne à aujourd'hui)

| Version | En une ligne | Migration BDD ? |
|---|---|---|
| **v2.4** | CRUD complet + fil fusionné (ta base corrigée) | non |
| **v2.5** | Déploiement : Netlify + Neon + Cloudinary | non (prod créée au 1er build) |
| **v2.6** | Doc : l'exo 13 (colonne gauche du profil) | non |
| **v2.7** | Build Netlify réparé (les archives ne cassent plus le build) | non |
| **v2.8** | Compteurs de vues + onglets profil + thème maison + dev local débloqué | **OUI** (`db:push`) |
| **v2.9** | L'onglet « Aimés » implémenté EN LIGNE (la solution de ton exo 10) | non |
| **v2.10** | Nouveau layout des posts + diagnostics des uploads | non |
| **v2.11** | Nom « Wakhtâane » centré + le zip cumulatif qui répare le dépôt | non |
| **v2.12** | La chasse aux bugs : tes 4 signalements + 2 conforts | non |
| **v2.12.1** | Docs uniquement : le recap « depuis ma v2.3 » + le plan de reprise | non |
| **v2.13** | Vie sociale : 👎 j'aime pas, 🔔 notifications, listes abonnés, « Aimé par », vues honnêtes, onglets mobiles | **OUI** (`db:push` + `db:vues`) |

---

## v2.4 — CRUD complet + fil fusionné (TA base, corrigée)

C'est LA version qui a fusionné ton travail et le mien : la base de code est
**ton zip « Wakhtaane actu v2.3 »**. Ton travail conservé : `FenetrePost`
(le composeur renommé), `ApercuMedias`, le menu options avec ton « Copier le
lien » fonctionnel (exo 5, validé), le « Signaler », la barre haute avec
`onOuvrirModal`, `photo-profil/route.ts`, `logo.svg`, `robots.txt`, les
routes légales du proxy.

- **Corrigé chez toi** : erreurs de syntaxe qui empêchaient la compilation
  (un crochet perdu dans `api/posts/route.ts`, `odalOuvert` dans
  `layout-feed.tsx`), le bouton « + » qui n'ouvrait RIEN (deux états qui ne
  s'écoutaient pas), like/repost de la page détail régressés en toasts
  « à venir », bouton « Suivre » régressé, `useSearchParams()` sans
  `<Suspense>` (le build de prod échouait), fins de ligne Windows (CRLF),
  sauvegardes numérotées (`*1.tsx`) sorties du projet.
- **Ajouté** :
  - **modifier / supprimer SON post** (API `PATCH /api/posts/[id]` + modal
    pré-remplie) → le CRUD post est complet ;
  - **éditer son profil** (`PATCH /api/utilisateurs/moi` + modal photo +
    champs texte) ;
  - **le fil fusionné** : `elements-fil.ts` mélange posts ET reposts sans
    texte, triés par date, avec pagination exacte et filtre « abonnements » ;
  - l'enveloppe « X a repartagé » au-dessus des cartes (`element-fil.tsx`) ;
  - les onglets **« Pour toi / Abonnements »** dans le feed.

## v2.5 — Le déploiement (Netlify + Neon + Cloudinary)

L'app peut partir en ligne. Ajoutés : `netlify.toml`, le script
`build-netlify.sh` (bascule le schéma vers PostgreSQL **sur le serveur de
build seulement**), `stockage-images.ts` (sharp en dev, Cloudinary en prod),
le `.env.example`, et le guide `GUIDE-DEPLOIEMENT-NETLIFY.md` (~45 min, 0
FCFA). Aucun changement visible dans l'app — c'est de l'infrastructure.

## v2.6 — Doc uniquement : l'exo 13

Ajout de l'exo « la colonne gauche de la page profil » (le « gouffre » vide à
gauche du profil) dans `EXERCICES-PRATIQUE.md`, avec mesures réelles et
pièges.

## v2.7 — Build Netlify réparé

Le build en ligne échouait à la toute dernière étape (type-check) à cause
des **archives** présentes dans le dépôt (dont ton zip v2.3 extrait !) dont
les vieilles props ne matchaient plus. `tsconfig.json` ne type-checke plus
que le code vivant. Leçon : `next build` = compilation (suit les imports)
PUIS type-check (suit le tsconfig).

## v2.8 — Vues, onglets profil, thème maison… et le dev local débloqué

- **L'incident qui t'intéresse aujourd'hui** : le dev local était cassé avec
  `the URL must start with the protocol postgresql://` — le schéma local était
  resté sur `provider = "postgresql"` après la mise en place du déploiement.
  Depuis v2.8, `build-netlify.sh` **répare et restaure** le schéma
  automatiquement : le local reste SQLite, le build bascule vers PostgreSQL
  le temps du build, puis remet tout. (Ton erreur Neon d'aujourd'hui, c'est
  la même famille de problème — voir plus bas.)
- **Les compteurs de vues** (comme X) : une vue = la carte reste affichée à
  50 % pendant 1 seconde ; une seule fois par personne et par post
  (`VuePost` + `@@unique` = la BDD elle-même empêche les doublons). Le
  compteur s'affiche sur les cartes, la page détail et le total du profil.
- **Les onglets « Commentaires » et « Reposts » du profil** (fini « Bientôt
  disponible » sur 2 des 4 onglets — le 4e, « Aimés », reste TON exo 10).
- **Le thème maison** : next-themes (dernière version) était incompatible
  avec React 19.2 → gestionnaire écrit nous-mêmes (~90 lignes commentées,
  zéro dépendance), avec mini-script anti-flash rendu côté serveur.
- **Migration nécessaire** : `bun run db:push` (ajoute `Post.vues` + la table
  `VuePost`, sans perdre de données).

## v2.9 — L'onglet « Aimés » EN LIGNE (la solution de ton exo 10)

La version en ligne ne devait plus montrer « Bientôt disponible » sur le 4e
onglet du profil. La solution est donc **visible en ligne** (et documentée
dans `CHANGELOG.md` v2.9) : requête `like.findMany` sur le profil VISITÉ,
tri JavaScript (le modèle Like n'a pas de date), drapeaux aimé/repartagé
calculés pour le VISITEUR. **Ton zip local garde l'onglet à l'état
d'exercice** — c'est volontaire, l'exo reste le tien.

## v2.10 — Nouveau layout des posts + diagnostics des uploads

- Les cartes passent au style **« en-tête pleine largeur »** (TA proposition) :
  ligne 1 = avatar + nom + @pseudo + date + menu, ligne 2 = texte et images
  sur TOUTE la largeur — le feed et la page détail sont enfin cohérents.
- Les uploads qui échouaient en ligne affichent désormais **la vraie cause**
  (Cloudinary mal configuré, etc.) au lieu d'un « Erreur pendant le
  chargement » générique.

## v2.11 — Le nom centré + le zip cumulatif

- « Wakhtâane » est **toujours centré au millimètre** dans la barre haute
  (pattern `absolute left-1/2 -translate-x-1/2`), cliquable → retour au fil.
  La recherche déménage à droite.
- Le dépôt GitHub était à moitié mis à jour (mélange v2.5/v2.8 cassait le
  build) → livraison d'un **zip complet cumulatif** (26 fichiers) qui répare
  le dépôt quel que soit son état.

## v2.12 — La chasse aux bugs (tes 4 signalements + 2 conforts)

| # | Ce que tu avais signalé | La correction en une ligne |
|---|---|---|
| 1 | Barre haute desktop : options coincées à gauche | le ressort `flex-1` était masqué sur desktop (`md:hidden`) — démasqué, les options vont au bord DROIT, nom centré, menu à gauche |
| 2 | Carte : contenu collé + actions tassées | `mt-1.5` → `mt-3` sous l'en-tête ; suppression du `max-w-md` : les 4 actions s'étalent sur TOUTE la largeur (`justify-between`) |
| 3 | Supprimer → page Not Found du post supprimé | le clic sur « ... » remontait jusqu'à la carte (cliquable = ouvrir le post) → `e.stopPropagation()` ; plus aucune navigation parasite |
| 4 | Modifier → le modal se fermait tout seul, page détail | MÊME cause que le 3 — même correction (ceinture et bretelles : sur le déclencheur ET l'enveloppe) |
| 5 | Répondre à une réponse → mauvais destinataire (Moussa/Awa) | bug DOUBLE corrigé : le bouton « Répondre » visait toujours la racine, ET l'API écrasait le parent par la racine — désormais l'API garde le parent DIRECT et l'affiche « ↳ en réponse à @awa » |
| 6 | Inscription : confirmer le mot de passe + l'œil | champ « Confirmer » vérifié AVANT tout envoi (rien ne part vers l'API) + bouton œil sur l'inscription ET la connexion |

Tout a été **testé dans un vrai navigateur** avant livraison (mesures au
pixel pour la mise en page, scénario complet Moussa → Awa → Khadija pour les
commentaires). Voir `LISEZ-MOI-V2.12.md`.

## v2.12.1 — Docs uniquement (le recap « depuis ma v2.3 »)

Aucun code modifié. Deux fichiers ajoutés : `MISES-A-JOUR-DEPUIS-V2.3.md`
(le parcours) et `TODO-DEMARRAGE.md` (le plan d'action). Le zip
`wakhtaane-v2.12.1-local.zip` = le projet complet v2.12 (onglet
« Aimés » toujours à l'état d'exercice) + ces deux documents.

## v2.13 — La version « vie sociale » (la tienne, aujourd'hui)

La première version pensée pour les interactions ENTRE gens — testée en
vraie application avant livraison (build + scénario complet
awa/moussa/khadija + mesures au pixel sur mobile). Détail complet dans
`CHANGELOG.md` v2.13 et explications dans `LISEZ-MOI-V2.13.md` :

- **👎 « Je n'aime pas »** — le pattern à 3 états de YouTube/Reddit :
cliquer l'un déselectionne l'autre (ton « 2e option » était la bonne —
c'est ce que font tous les autres). Sans notification : on n'envoie
jamais à quelqu'un un « X n'aime pas ton post ».
- **🔔 Notifications** — une table `Notification` + la cloche dans la
barre haute (badge rafraîchi toutes les 30 s) + la page `/notifications`
(« X a aimé ta publication », tout-lu automatique). 5 types : like,
commentaire, repost, citation, abonnement. Et la réponse à ta question
« comment ça se passe sur mobile dans le panneau du téléphone » : 3
étages possibles (centre interne → Web Push → app native), expliqués
dans LISEZ-MOI §3 — le centre interne est livré, le Web Push est la
suite logique si tu la veux.
- **📋 Listes « Abonnés / Abonnements »** — les compteurs du profil sont
devenus des LIENS (l'ancien exo 11, résolu — le composant
`liste-utilisateurs.tsx` est le MODÈLE du pattern « fetch une API →
afficher », écrit pour que tu le recopies).
- **❤️ Modal « Aimé par »** — sur la page détail, le NOMBRE de likes
ouvre la liste des gens. Solution complète EN LIGNE ; sur ton local,
c'est le nouveau **EXO 14** (coquille prête + énoncé détaillé).
- **👁 Vues honnêtes** — tes « ~30 vues alors que je suis seul » venaient
des compteurs DE DÉMO du seed v2.8 (34, 47… sans visiteurs réels).
Nouveau seed honnête (1 personne = 1 vue) + script `bun run db:vues`
pour remettre TA base d'aplomb. Et le total de vues a été RETIRÉ du
profil (ta demande) — les vues restent post par post.
- **📱 Onglets profil réparés sur mobile** — `grid grid-cols-4` + icônes
par onglet (avant : 4 × 100 px dans un écran de 375 px → tout se
coincait). Mesuré après correction : 373 px utilisés sur 375, zéro
débordement.
- **✅ Ton exo 10 validé** — bon à ~90 % ; deux bugs d'affichage (un
`return` inatteignable + le `if` d'onglet manquant) expliqués dans
LISEZ-MOI §1. La solution est intégrée à ton local : exo clos.

**Migration BDD obligatoire en local** : `bun run db:push` puis
`bun run db:vues` (en ligne : automatique au build Netlify). Et nouveauté
confort : le zip local contient désormais un `.env` prêt pour le SQLite —
**Neon est débranché dès l'extraction** (marche arrière dans
`REBRANCHER-NEON.md`).

---

# LE BUG DU « REPOST QUI N'EXISTE PLUS » (ta question du jour)

## Le symptôme (tes mots)

Sur ta version locale, tu publies un nouveau post → il s'affiche, mais avec
**un cadre accroché en dessous** comme une citation/repost, contenant
« Cette publication cite un post qui n'existe plus ». La version en ligne,
elle, ne l'affiche pas.

## L'erreur — où elle est exactement

Deux fichiers travaillent ensemble :

1. **`src/lib/serialisation-post.ts`** — la ligne qui convertit le post de la
   BDD en JSON pour le navigateur. Dans TA version (v2.3) :

   ```ts
   // AVANT (v2.3 — le bug)
   citePost: post.citePost
     ? serialiserPost(post.citePost)
     : (post.citePost === null ? null : undefined),
   ```

2. **`src/components/posts/carte-post.tsx`** — la carte affiche le cadre
   « n'existe plus » quand `citePost` vaut `null` :

   ```tsx
   {post.citePost === null && (
     <div className="…">Cette publication cite un post qui n'existe plus.</div>
   )}
   ```

## Pourquoi ça buggait (le piège Prisma)

Quand une requête Prisma charge un post avec `include: { citePost: … }`, la
relation est **TOUJOURS chargée**. Elle vaut `null` dans DEUX cas
différents :

- le post **n'est pas une citation** (le cas de 99 % des posts — dont tous
  tes nouveaux posts) ;
- le post EST une citation **dont l'original a été supprimé** (le
  `onDelete: SetNull` met la relation à null mais garde la clé).

Avec la relation seule, ces deux cas sont **indiscernables** : l'ancien code
renvoyait donc `citePost: null` pour CHAQUE post normal… et la carte
affichait l'habillage « n'existe plus » sous chaque post sans citation. C'est
exactement ce que tu voyais.

## La correction (v2.8 — déjà dans ton zip, et en ligne)

On utilise **la clé `citePostId`** (un champ du post lui-même, toujours
chargé, indépendant de la relation) pour distinguer les trois cas :

```ts
// APRÈS (v2.8 — corrigé)
citePost: post.citePost
  ? serialiserPost(post.citePost)        // 1. vraie citation → on l'affiche
  : post.citePostId != null
    ? null                               // 2. citation dont l'original a été
                                           //    supprimé → « n'existe plus »
    : undefined,                         // 3. pas une citation → RIEN
```

(Rappel : `null` = « le cadre n'existe plus », `undefined` = « ce post n'est
pas une citation, n'affiche rien du tout » — la carte teste les deux.)

**Pourquoi la version en ligne ne l'a pas** : elle a reçu ce correctif dès la
v2.8. Ta version locale étant restée sur ta v2.3, elle a gardé l'ancienne
ligne. **Applique le zip v2.12.1 et le bug disparaît** — aucune donnée à
corriger, c'est uniquement de l'affichage.

---

# L'ERREUR NEON « Can't reach database server » (ta 2e question)

```
Can't reach database server at
ep-lingering-fire-…-pooler.c-9.eu-central-1.aws.neon.tech:5432
    at obtenirUtilisateurCourant (src\lib\auth.ts) — appelé par PageFeed
```

## Ce que ce n'est PAS : la « migration auto »

Prisma ne fait **jamais** rien tout seul : ni migration, ni `db push`. Ces
commandes ne s'exécutent que quand TOI tu les tapes. L'erreur se produit
**au moment où la page affichée interroge la base** : le feed appelle
`obtenirUtilisateurCourant()` → `prisma.utilisateur.findUnique()` → le client
Prisma ouvre une connexion vers le serveur écrit dans ton `.env`… et le
serveur Neon ne répond pas.

## Pourquoi Neon ne répond pas

Deux causes se cumulent chez toi :

1. **Le palier gratuit de Neon endort la base** (« scale to zero ») après
   quelques minutes sans activité. La première connexion suivante doit
   RÉVEILLER le serveur — elle peut dépasser le délai et échouer, surtout
   avec une connexion instable. (Ça explique que l'erreur puisse aller et
   venir.)
2. **Surtout : ta version locale est réglée sur PostgreSQL/Neon** — ton
   client Prisma généré attend une URL `postgresql://` et ton `.env` pointe
   vers Neon. Or le projet est prévu pour tourner **en SQLite local** quand
   tu développes (c'est l'incident déjà documenté en v2.8 : à l'époque du
   premier déploiement, le schéma avait basculé en `postgresql` et ce réglage
   est resté dans la copie locale). Tant que ce réglage n'est pas remis, ton
   local dépendra d'un serveur à des milliers de kilomètres — même pour
   liker un post de test.

## DÉBRANCHER Neon (sans rien effacer) — pour ta version locale

On ne supprime RIEN : **la base Neon continue de servir la version en
ligne**, avec toutes ses données. « Débrancher » = dire à TA machine de
travailler avec **un simple fichier local** (SQLite) au lieu du serveur
Neon. Les deux bases sont totalement indépendantes.

Les commandes exactes sont dans `TODO-DEMARRAGE.md` (étape 2), mais le
principe tient en trois gestes :

1. `.env` → `DATABASE_URL="file:./db/custom_wakhtaane.db"` (la base devient
   un fichier dans `prisma/db/`) ;
2. `prisma/schema.prisma` → `provider = "sqlite"` (déjà le cas dans le zip
   v2.12.1 — c'est ton vieux schéma local qui traîne en `postgresql`) ;
3. `bun run db:push` → crée le fichier de base **et régénère le client
   Prisma** : c'est CETTE étape qui remplace définitivement le client
   PostgreSQL qui causait l'erreur. Puis relance `bun run dev`.

Avantages : plus aucune erreur de connexion, ça marche sans internet, c'est
instantané, et **aucun risque** pour les données en ligne (tu ne peux plus
les toucher par accident en testant un exo).

Base vide au premier lancement ? Soit tu recopies ton ancien fichier
`.db`, soit `bun run db:seed` recrée les 3 comptes de test
(awa / moussa / khadija, mot de passe `motdepasse123`) avec posts, likes,
commentaires, reposts et abonnements.

## REBRANCHER Neon plus tard (au cas où) — la marche arrière

Si un jour tu veux que ton local relise la base de la version en ligne :

1. `prisma/schema.prisma` → `provider = "postgresql"` (une ligne) ;
2. `.env` → `DATABASE_URL="postgresql://…@ep-lingering-fire-…neon.tech/…?sslmode=require"`
   (la même que sur Netlify) ;
3. `bun run db:generate` (régénère le client pour PostgreSQL) — **pas besoin
   de `db:push`** : la base Neon a déjà toutes ses tables, c'est celle de la
   prod ;
4. relance `bun run dev`. Si la base dort, la première page peut mettre
   quelques secondes ou échouer une fois : ouvre
   [console.neon.tech](https://console.neon.tech) (ou réessaie) pour la
   réveiller.

Et pour re-redébrancher : les trois gestes du paragraphe précédent, dans
l'autre sens. Le fichier SQLite `prisma/db/custom_wakhtaane.db` garde tes
données locales entre les deux.

---

# OÙ TU EN ÉTAIS dans les exercices (et ce qui t'attend)

| Exo | C'est quoi | État |
|---|---|---|
| 1 — Page « À propos » | `/a-propos` | ✅ réalisé par toi, corrigé en v2.3 |
| 5 — « Copier le lien du post » | le menu des posts | ✅ réalisé par toi, validé en v2.4 |
| 10 — L'onglet « Aimés » du profil | le 4e onglet | ✅ **VALIDÉ en v2.13** (ta tentative était bonne à 90 % — 2 bugs expliqués dans LISEZ-MOI §1 ; solution intégrée) |
| 11 — Listes « Abonnés / Abonnements » | le profil | ✅ **résolu en v2.13** (compteurs cliquables → pages ; le composant est ton modèle pour l'exo 14) |
| 8 — Page `/notifications` | la cloche | ✅ **résolu en v2.13** (cloche + page + 5 types de notifs) |
| **14 — Modal « Qui a aimé ? »** | la page détail d'un post | **à toi** — coquille prête dans `modal-aimants.tsx`, énoncé ci-dessous, solution visible en ligne |
| 12 — « Afficher plus » dans le feed | la pagination | à toi — le terrain est préparé dans `feed.tsx` |
| 13 — Colonne gauche du profil | « le gouffre » | à toi — ton idée, mesures et pièges dans `EXERCICES-PRATIQUE.md` |
| 2, 3, 4, 6, 7, 9 | page 404, pied de page, /explorer, /parametres, écran de chargement, colonne gauche du feed | à toi, quand tu veux — ce sont des fichiers NOUVEAUX, rien à défaire |

**L'ordre conseillé** (et le « quoi écrire d'abord » pour chacun) est dans
`TODO-DEMARRAGE.md`.

---

*Récapitulatif des documents : `CHANGELOG.md` (le détail technique, v2.0 →
v2.12), `LISEZ-MOI-V2.12.md` (le mode d'emploi des deux zips), ce fichier
(le parcours), `TODO-DEMARRAGE.md` (le plan d'action),
`EXERCICES-PRATIQUE.md` (les exos détaillés).*
