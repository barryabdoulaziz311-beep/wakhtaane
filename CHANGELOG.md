# CHANGELOG — Wakhtâane

> **Les marqueurs ⚡**
>
> Chaque endroit où l'assistant a modifié le code porte un marqueur :
>
> ```
> // ⚡(v2.2) — description courte
> ```
>
> - fichiers **ajoutés** → le marqueur est dans le bandeau de commentaire en haut
> - blocs **modifiés** dans un fichier existant → le marqueur est juste au-dessus
>   du bloc concerné
>
> Pour lister TOUS les points de modification :
>
> ```bash
> rg "⚡" src prisma scripts          # depuis la racine du projet
> ```
>
> Chaque version ci-dessous liste ses fichiers : marqueur + changement, pour
> savoir ce qui a bougé SANS relire tout le projet. Les étapes antérieures à
> v2.0 (la remise en route initiale) n'ont pas de marqueurs — le code de
> l'époque documentait déjà ses corrections avec des commentaires `🛠 BUG
> CORRIGÉ`, et cette liste fait foi.

---

## v2.13 — La version « vie sociale » : j'aime pas, notifications, listes & vues honnêtes

**Le contexte** : après la chasse aux bugs v2.12, l'apprenti attaque les
vraies fonctionnalités d'un réseau social. Ses demandes : un bouton
« je n'aime pas » (et comment les autres plateformes le font), un système
de notifications (comment ça marche, jusqu'où on peut aller), « qui m'a
aimé / qui me suit » (les listes), des vues cohérentes (son profil affichait
~30 vues alors qu'il est seul — coupable : les compteurs de démo du seed),
le retrait du total de vues du profil, des onglets réparés sur mobile, et la
validation de son exo 10 (l'onglet « Aimés »). Livré : tout ça, testé en
vraie application (build + scénario complet awa/moussa/khadija + mesures au
pixel pour les onglets mobiles).

### 1. ⚡ Le bouton « Je n'aime pas » (👎) — l'exclusion mutuelle façon YouTube

**Comment font les autres** (la question était posée) : YouTube et Reddit
utilisent TROIS états — neutre → j'aime / je n'aime pas — et cliquer l'un
DÉSELECTIONNE l'autre (c'est la 2e option envisagée par l'apprenti : celle
qu'on a implémentée). X, lui, n'a volontairement PAS de pouce bas. Notre
choix : le pattern YouTube, sans notification (on n'envoie jamais à
quelqu'un un « X n'aime pas ton post »).

| Fichier | Changement |
|---|---|
| `prisma/schema.prisma` | modèle `Desaime` AJOUTÉ — symétrique exact de Like (clé composée @@id([postId, utilisateurId])). Pourquoi une table séparée et pas un champ sur Like : les `_count.likes` de toutes les requêtes existantes restent justes sans y toucher |
| `src/app/api/posts/[id]/desaimer/route.ts` | NOUVELLE route — copie consciente de /aimer (même squelette), avec l'exclusion : déliker supprime le like existant. Pas de notification (choix d'UX documenté dans le fichier) |
| `src/app/api/posts/[id]/aimer/route.ts` | aimer supprime maintenant le délike éventuel (l'exclusion dans l'autre sens) + renvoie les DEUX compteurs + notification « a aimé » (voir plus bas) |
| `src/hooks/use-reaction-post.ts` | NOUVEAU hook — remplace `use-aimer-post.ts` (supprimé) : état { aime, desaime, nbLikes, nbDesaimes } avec bascules optimistes, rollbacks ET l'exclusion visible immédiatement (cliquer le pouce vide le cœur) |
| `src/components/posts/carte-post.tsx` | bouton 👎 (bleu au survol) à côté du cœur |
| `src/components/posts/carte-post-detaillee.tsx` | idem en grande taille, + le nombre de likes devient un BOUTON qui ouvre « Aimé par » |
| `src/types/index.ts` + `src/lib/serialisation-post.ts` | `nbDesaimes` / `desaimeParMoi` (compteur + drapeau, comme les likes) |
| `src/lib/elements-fil.ts`, `src/app/profil/[pseudo]/page.tsx`, `src/app/post/[id]/page.tsx`, `src/app/api/posts/[id]/route.ts` | le drapeau `desaimeParMoi` calculé partout où aimeParMoi l'était (3e requête groupée, même pattern anti-N+1) |

### 2. ⚡ Le système de NOTIFICATIONS (la cloche 🔔 + la page /notifications)

**Comment ça marche** (l'explication demandée) : chaque action qui te
concerne écrit une ligne dans une table `Notification` — la cloche ne fait
que LIRE cette table. Les « vraies » notifications du panneau du téléphone
(Web Push) sont un 2e étage, expliqué dans LISEZ-MOI-V2.13.md — pas
nécessaire pour commencer.

| Fichier | Changement |
|---|---|
| `prisma/schema.prisma` | modèle `Notification` AJOUTÉ : destinataire (toi), acteur (celui qui agit), type (like/commentaire/repost/citation/abonnement), postId?, commentaireId?, lu, createdAt. Cascade : une notif meurt avec son post/commentaire |
| `src/lib/notifications.ts` | NOUVEAU — LE seul endroit qui écrit une notification. Deux garanties : jamais de notif à soi-même (la règle d'or), jamais d'erreur remontée (une notif ratée n'annule pas un like réussi) |
| `src/app/api/notifications/route.ts` | NOUVELLE route GET — mes 30 dernières notifs (avec acteur + extrait du post/commentaire) + le compte de non-lues (le badge) |
| `src/app/api/notifications/lecture/route.ts` | NOUVELLE route POST — « tout est lu » (updateMany, comme sur X) |
| Création des notifs | dans les routes EXISTANTES, à la création seulement (pas au re-clic idempotent) : `aimer` (like), `commentaires` (l'auteur du post + l'auteur du commentaire parent s'il est différent), `repartager` (repost), `posts` (citation — repost AVEC texte), `abonnements` (nouveau suivi seulement, détecté AVANT l'upsert) |
| `src/components/notifications/cloche-notifications.tsx` | NOUVEAU — l'icône 🔔 de la barre haute : badge rouge (99+ au-delà), rafraîchi au montage + toutes les 30 s (polling — le « pourquoi pas plus malin » est documenté dans le fichier) |
| `src/components/notifications/liste-notifications.tsx` + `src/app/notifications/page.tsx` | NOUVEAUX — la page : phrase composée selon le type (« X a aimé ta publication »), extrait, date relative, point des non-lues, « tout lu » à l'ouverture. Le texte des notifs N'EST PAS en BDD (on stocke type+liens, la phrase vit côté client : changer un mot = zéro migration) |
| `src/components/layout/barre-haute.tsx` | la cloche intégrée entre le thème et le « + » |
| `src/proxy.ts` | `/notifications` ajoutée aux routes protégées (redirection /connexion si déconnecté) |

### 3. ⚡ « Qui a aimé ? » — le modal « Aimé par » (la partie EN LIGNE de l'exo 14)

| Fichier | Changement |
|---|---|
| `src/app/api/posts/[id]/aimants/route.ts` | NOUVELLE route GET — la liste des utilisateurs qui ont aimé le post (`like.findMany` + `include utilisateur`, trié par pseudo — le modèle Like n'a pas de date). **Présente sur la version EN LIGNE uniquement : sur le local, c'est TON exo 14** |
| `src/components/posts/modal-aimants.tsx` | NOUVEAU — la fenêtre « Aimé par » : fetch à l'OUVERTURE (on ne paie la requête que si on la demande), états chargement/erreur/vide/liste. Sur le local : coquille prête + placeholder « Exo 14 — à toi de jouer » |

### 4. ⚡ Les listes « Abonnés / Abonnements » (l'exo 11, résolu)

| Fichier | Changement |
|---|---|
| `src/app/profil/[pseudo]/abonnes/page.tsx` + `src/app/profil/[pseudo]/abonnements/page.tsx` | NOUVELLES pages publiques (le profil est public, ses listes aussi — comme X) |
| `src/components/profil/liste-utilisateurs.tsx` | NOUVEAU — le composant DÉMO du pattern « fetch une API → afficher » : il appelle l'API prête-depuis-la-v2.2 `GET /api/utilisateurs/[pseudo]/abonnements?liste=…`. C'est le MODÈLE à recopier pour l'exo 14 |
| `src/components/profil/bandeau-profil.tsx` | les compteurs « X abonnés » / « X abonnements » deviennent des LIENS vers ces pages (avant : `cursor-pointer` décoratif) |

### 5. 🛠 Vues honnêtes + retrait du total du profil

**Le coupable des « ~30 vues »** : le seed v2.8 écrivait des compteurs de
démo (34, 47…) SANS lignes dans le registre VuePost — les profils
affichaient des vues de gens qui n'existaient pas. (Oui, c'était fait
exprès « pour faire réaliste » — mauvaise idée, signalement légitime.)

| Fichier | Changement |
|---|---|
| `scripts/seed.ts` | chaque compteur est désormais ÉGAL au registre (2 vues = 2 lignes VuePost, zéro compris) : le seed applique la règle affichée dans l'app |
| `scripts/reinitialiser-vues.ts` | NOUVEAU script (`bun run db:vues`) — recalcule chaque Post.vues depuis le registre VuePost (un groupBy + un update par écart). Pour remettre TA base d'aplomb sans re-seeder |
| `src/components/profil/bandeau-profil.tsx` | le compteur « X vues » RETIRÉ du profil (demande de l'apprenti) — les vues restent visibles post par post (cartes + page détail) |
| `src/app/profil/[pseudo]/page.tsx` | l'aggregate `_sum.vues` retiré (une requête de moins par profil) |
| `src/types/index.ts` | `CompteursProfil.nbVues` retiré (note historiée dans le type) |

### 6. 🛠 Onglets du profil réparés sur MOBILE

**Avant** : `flex overflow-x-auto` + `min-w-[100px]` → 4 onglets × 100 px =
400 px dans un écran de 375 px → tout se tassait, la barre scrolait, le
marqueur actif partait hors champ. **Mesuré après correction** : nav de
373 px dans un écran de 375 px, zéro débordement, 4 boutons, marqueur visible.

| Fichier | Changement |
|---|---|
| `src/components/profil/bandeau-profil.tsx` | `grid grid-cols-4` (la largeur est partagée en 4 parts égales, quoi qu'il arrive) + une ICÔNE par onglet (Newspaper/MessageCircle/Repeat2/Heart — c'est elle qui sauve le mobile, façon X) + marqueur `left-2 right-2` qui ne déborde plus. Le double marqueur (border-b-2 + span) est nettoyé : un seul trait |

### 7. ✅ L'exo 10 (onglet « Aimés ») — la correction de la tentative de l'apprenti

Sa tentative était à ~90 % bonne (requête serveur correcte, drapeaux
corrects) ; l'affichage avait DEUX bugs, expliqués en détail dans
LISEZ-MOI-V2.13.md : (1) le `if (aimes.length === 0)` englobait aussi le
return de la liste → code INATEIGNABLE (et quand la liste était pleine, le
composant ne renvoyait RIEN → l'onglet vide) ; (2) le `if (ongletActif ===
"aimes")` manquait. La version locale intègre désormais la solution (même
code que la v2.9 en ligne) — l'exo est VALIDÉ et clos.

### Ce qui n'a PAS changé

- Le repost dupliqué « post qui n'existe plus » : déjà corrigé côté local
  par le zip v2.12.1 (la correction v2.8 `citePostId != null`), rien de
  nouveau à faire.
- La barre haute, le composeur, le thème : inchangés (la ligne
  `useState` de barre-haute signalée « corrompue » pendant le développement
  était un artefact d'affichage — vérifiée octet par octet dans les zips
  v2.12 : elle a toujours été valide).

---

## v2.12.1 — Documentation uniquement : le recap « depuis ma v2.3 » + le plan de reprise

**Le contexte** : l'apprenti reprend SA version locale après une pause — il
demande (1) à être sûr d'être à jour, (2) un fichier récapitulant les mises
à jour étape par étape depuis là où il s'était arrêté (v2.3), (3) un TODO
« quoi faire / quoi écrire d'abord et ensuite », (4) de DÉBRANCHER la base
Neon de son local (qui lui renvoie `Can't reach database server`) sans rien
effacer, avec la marche arrière conservée.

**Aucun code modifié.** Deux fichiers AJOUTÉS :

| Fichier | Rôle |
|---|---|
| `MISES-A-JOUR-DEPUIS-V2.3.md` | le parcours complet v2.3 → v2.12 version par version (avec l'explication du bug « cette publication cite un post qui n'existe plus » — le `citePost === null` de sa v2.3, corrigé en v2.8 par la clé `citePostId` — et la cause de l'erreur Neon : client local resté sur PostgreSQL alors que le dev est prévu en SQLite, l'incident déjà connu de la v2.8) |
| `TODO-DEMARRAGE.md` | le plan de reprise pas à pas : sauvegarde → extraction du zip → DÉBRANCHEMENT Neon (`.env` vers `file:./db/custom_wakhtaane.db` + `db:push` qui régénère le client) → checklist de vérification des corrections v2.12 → l'exo 10 (l'onglet « Aimés ») avec l'ordre d'écriture type → réponse → transmission → affichage, les 4 pièges → exos suivants (11, 12, 13). Encadré REBRANCHEMENT Neon (provider `postgresql` + `db:generate`, sans `db:push` — la base de prod a déjà ses tables) |

**Zip** : `wakhtaane-v2.12.1-local.zip` = le projet complet v2.12 (l'onglet
« Aimés » toujours à l'état d'exercice, exo 10) + ces deux documents.

---

## v2.12 — La version « chasse aux bugs » (retours du premier vrai usage)

**Le contexte** : la v2.11 est en ligne, le build passe, les vues
fonctionnent — place au premier retour d'usage réel. Cette version corrige
QUATRE bugs signalés et ajoute DEUX confort de saisie. Chaque correction a
été **testée en local avec un vrai navigateur** (mesures de position + scénario
complet de commentaires), voir LISEZ-MOI-V2.12.md pour les détails.

### 1. 🛠 BUG — La barre haute sur desktop : les options coincées à gauche

**Le symptôme** : sur grand écran, la recherche, le bouton thème, le « + » et
l'avatar restaient collés au logo, à GAUCHE de la barre (ils ne touchaient
presque jamais le bord droit).

**La cause** : le ressort `flex-1` qui pousse le bloc de droite… était
`md:hidden` — invisible sur desktop. Il ne poussait donc rien.

| Fichier | Changement |
|---|---|
| `src/components/layout/barre-haute.tsx` | ⚡(v2.12) — le ressort devient `flex-1` sans condition : le bloc d'actions est poussé au bord DROIT sur tous les écrans. Le nom reste centré (pattern absolute v2.11), le menu à gauche. **Mesuré au pixel** : centre du nom = 640/640 sur un écran de 1280 px, avatar à 16 px du bord droit ; sur mobile 390 px, centre 195/195. |

### 2. 🛠 BUG — La carte de post : contenu collé + actions tassées à gauche

**Les symptômes** : (a) le texte/images du post était presque collé à la ligne
d'identité (avatar + nom) ; (b) la ligne d'actions (commenter, repartager,
aimer, vues) ne s'étalait que sur les 2/3 de la carte, tassée à gauche.

| Fichier | Changement |
|---|---|
| `src/components/posts/carte-post.tsx` | ⚡(v2.12) — (a) `mt-1.5` → `mt-3` : le contenu respire sous l'en-tête ; (b) suppression du `max-w-md` sur la ligne d'actions : `justify-between` s'applique maintenant à TOUTE la largeur de la carte (mesuré : ligne de 782 px sur une carte de 814 px, 4 actions réparties de 145 à 927 px). |

### 3. 🛠 BUG — Supprimer / Modifier un post depuis le fil = navigation parasite

**Les symptômes** (les deux ont la MÊME cause) :
- « Supprimer » → le post disparaît MAIS la page bascule sur `/post/[id]` du
  post supprimé → **Not Found**, il fallait faire retour ;
- « Modifier » → le modal s'ouvrait puis se fermait tout seul, et on se
  retrouvait sur la page détail du post.

**La cause** : le bouton « ... » vit DANS la `<article onClick={allerPost}>`
de la carte (cliquer la carte ouvre le post — voulu). Le clic sur « ... »
remontait donc jusqu'à l'article → `router.push(/post/[id])` partait PENDANT
que le menu s'ouvrait. Pour « Supprimer » : navigation + suppression → page
d'un post mort. Pour « Modifier » : le modal s'ouvrait dans le fil, puis la
navigation remplaçait le fil par la page détail → le modal disparaissait
avec lui.

| Fichier | Changement |
|---|---|
| `src/components/posts/menu-options-post.tsx` | ⚡(v2.12) — `onClick={(e) => e.stopPropagation()}` sur le déclencheur « ... » : le clic ouvre le menu, POINT. |
| `src/components/posts/carte-post.tsx` | ⚡(v2.12) — ceinture et bretelles : `stopperPropagation` aussi sur l'enveloppe du menu. |

**Testé de bout en bout** : publier → « ... » → URL inchangée → Modifier →
modal ouvert, URL inchangée → Échap → toujours le fil → « ... » → Supprimer →
confirm → post disparu, URL TOUJOURS le fil. Plus aucune page Not Found.

### 4. 🛠 BUG — Répondre à une réponse : le mauvais destinataire (le bug Moussa/Awa)

**Le symptôme** : Moussa commente, Awa répond à Moussa, Khadija clique
« Répondre » sur LA RÉPONSE D'AWA → la saisie affiche « En réponse à
**@moussa** » et l'étiquette publie « en réponse à @moussa ». 

**La cause (double)** :
1. côté client, le bouton « Répondre » des réponses appelait
   `demarrerReponse(racine)` — toujours la racine du fil, jamais la réponse
   cliquée ;
2. côté API, le POST **aplatissait** les réponses-à-réponses vers la racine
   (`parentFinalId = parent.repondAId ?? parent.id`) : la BDD elle-même
   perdait le vrai destinataire.

**La correction** : l'API enregistre désormais le parent DIRECT, et c'est le
client qui fait le regroupement visuel. Le fil reste à 1 niveau d'indentation
(façon X), mais l'étiquette « en réponse à @… » montre le VRAI destinataire.

| Fichier | Changement |
|---|---|
| `src/app/api/posts/[id]/commentaires/route.ts` | ⚡(v2.12) — plus d'aplatissement : `parentFinalId = parent.id` (le parent direct). Vérification « même post » conservée. |
| `src/components/posts/zone-commentaires.tsx` | ⚡(v2.12) — (a) `demarrerReponse(reponse)` au lieu de la racine ; (b) nouvelle fonction `racineDe()` : remonte la chaîne `repondAId` pour ranger chaque réponse sous sa racine (garde-fou 100 itérations) ; (c) nouvelle prop `pseudoParentDirect` : l'étiquette n'apparaît QUE pour les réponses aux réponses (répondre au 1er commentaire du fil reste évident, pas d'étiquette). |

**Compatibilité** : aucun changement de schéma (la colonne `repondAId`
existait). Les ANCIENNES données (aplaties vers la racine) restent
compatibles — leur chaîne ne fait qu'un maillon. **Testé** : Moussa (racine)
→ Awa répond → Khadija répond à Awa → l'API renvoie « en réponse à @awa »
avec parent direct = le commentaire d'Awa. AVANT, ce même scénario renvoyait
« en réponse à @moussa ».

### 5. ✨ CONfort — Inscription : confirmer le mot de passe + afficher/masquer

| Fichier | Changement |
|---|---|
| `src/components/auth/formulaire-inscription.tsx` | ⚡(v2.12) — nouveau champ « Confirmer le mot de passe » : vérifié EN LOCAL avant tout envoi (les deux doivent être identiques, message sous le champ, l'API n'est même pas contactée — ce champ ne part jamais vers le serveur). Bouton œil (Eye/EyeOff) sur les DEUX champs : `type="text" ↔ "password"`, `type="button"` pour ne pas soumettre, `pr-10` pour la place de l'icône. |
| `src/components/auth/formulaire-connexion.tsx` | ⚡(v2.12) — le même bouton œil sur le mot de passe de connexion (confort + cohérence). |

**Testé** : mots de passe différents → message « Les deux mots de passe ne
correspondent pas », aucun compte créé ; œil → le champ passe bien en
`text` puis redevient `password` ; comptes identiques → compte créé et
redirection vers le fil.

### 6. Les deux zips de cette version

- **`wakhtaane-v2.12-netlify.zip`** — les fichiers modifiés par la v2.12
  SEULEMENT (ton dépôt est cohérent en v2.11, le build passe) : à extraire
  PAR-DESSUS le dossier `wakhtaane-netlify` puis `git add . && git commit
  && git push` → Netlify rebuild.
- **`wakhtaane-v2.12-local.zip`** — le projet COMPLET pour ta version locale :
  toutes les fonctionnalités à jour (v2.12 comprises), MAIS l'onglet « Aimés »
  du profil remis à l'état d'EXERCICE (placeholder) comme avant la v2.9 —
  c'est l'exo 10, il reste le tien. Les 4 fichiers concernés sont les
  versions d'avant-v2.9 ; tout le reste est à l'état v2.12. Voir
  LISEZ-MOI-V2.12.md, section « projet local », pour la marche à suivre et
  la liste des fichiers à sauvegarder si tu as déjà avancé d'autres exos.

---

## v2.11 — Nom de l'app centré + remise d'aplomb du dépôt (zip complet)

**Le contexte** : après un téléversement partiel des fichiers v2.9 sur GitHub,
le déploiement cassait (`Can't resolve 'next-themes'` × 3) et les vues
restaient à 0 en ligne. Cause : le dépôt mélangeait un `package.json` NEUF
(sans next-themes, comme en v2.8) et des ANCIENS fichiers de thème
(`fournisseur-theme.tsx`, `bouton-theme.tsx`, `sonner.tsx`) qui l'importaient
encore — plus les fichiers qui enregistrent les vues (`carte-post.tsx` v2.8+,
`use-enregistrer-vue.ts`, `vue/route.ts`) jamais arrivés en ligne.

**La réponse v2.11** : un ZIP COMPLET (26 fichiers, l'état cohérent v2.8 →
v2.11 cumulé) à téléverser EN ENTIER — plus de mise à jour fichier par
fichier.

### 1. Le nom « Wakhtâane » centré dans la barre haute (la demande du jour)

| Fichier | Changement |
|---|---|
| `src/components/layout/barre-haute.tsx` | ⚡(v2.11) — le nom « Wakhtâane » (Wakh en primary + tâane en ambre) est TOUJOURS centré au millimètre : pattern `absolute left-1/2 -translate-x-1/2` sur une barre `relative`, cliquable → retour au fil. La recherche déménage du centre vers la droite (compacte `w-44`, visible seulement ≥ 1024 px). Le logo garde sa place à gauche, sans texte dupliqué. |

### 2. Rien d'autre ne change dans le code

Les vues, l'onglet « Aimés », le nouveau layout des posts, le diagnostic des
uploads : tout était déjà prêt (v2.8 → v2.10) — c'est le dépôt GitHub qui
n'en avait reçu qu'une partie. Le zip v2.11 est CUMULATIF : il contient
l'état complet, donc il répare aussi bien un dépôt resté à v2.5 qu'un dépôt
à moitié mis à jour.

**Preuve que le comptage des vues fonctionne** (testé en local, deux
comptes) : un utilisateur qui n'a jamais vu le fil → ses cartes visibles
passent de 18 à 19 et de 11 à 12 après 1 seconde d'affichage ; un utilisateur
qui les a déjà vues → aucun changement (dédoublonnage BDD, 1 vue par
personne et par post). Seules les vues de membres CONNECTÉS sont comptées.

---

## v2.10 — Layout des posts « en-tête pleine largeur » + diagnostic des uploads

**Deux chantiers liés à ton retour après le premier vrai déploiement** : (1) la
mise en page des posts passe du style X (2 colonnes) au style « en-tête + dessous »
que TU as proposé — avatar, nom et @pseudo sur une ligne, contenu et images en
dessous pleine largeur ; (2) les uploads qui échouaient en ligne sont désormais
**diagnostiquables** : la vraie cause (Cloudinary mal configuré…) remonte
jusqu'au toast au lieu d'un « Erreur pendant le chargement » générique.

### 1. Le nouveau layout des cartes de post

```
AVANT (style X)                     APRÈS (v2.10 — comme la page détail)
[Avatar] Nom @pseudo · 2 h          [Avatar] Nom @pseudo · 2 h      [⋮]
         Texte indenté…             Texte — pleine largeur
         [image indentée]           [image — pleine largeur]
         ❤ 12  💬 3  🔁 5  👁 142    ❤ 12  💬 3  🔁 5  👁 142
```

| Fichier | Changement |
|---|---|
| `src/components/posts/carte-post.tsx` | ⚡(v2.10) — la carte repensée : ligne 1 = identité (avatar + nom + @pseudo + date + menu ⋮), ligne 2 = contenu, puis images et citation pleine largeur, puis actions. La citation « carte dans la carte » et les actions sont inchangées (déjà compactes/déjà en pleine largeur) |

**Pourquoi ce choix** : la page de détail `/post/[id]` utilisait DÉJÀ ce
pattern → le feed et le détail sont enfin cohérents ; les images profitent de
toute la largeur (adapté aux posts photo) ; la cible Wakhtâane est plus
habituée à Facebook qu'à X. Bonus pédagogique : le composant est plus simple
(fini le `flex-1` ouvert jusqu'en bas, l'ancienne source d'un bug de divs).

### 2. Le diagnostic des uploads (images de posts + photo de profil)

**Le contexte** : en ligne, images de posts et photos de profil échouaient
avec un simple « Erreur pendant le chargement des images » — impossible de
savoir si ça venait de Cloudinary, du réseau ou d'autre chose, sans accès aux
logs Netlify.

| Fichier | Changement |
|---|---|
| `src/app/api/upload/post-images/route.ts` | ⚡(v2.10) — le `catch` renvoie désormais la cause réelle : `Erreur pendant le chargement des images — Cloudinary a refusé l'upload : …` (le toast l'affiche tel quel) |
| `src/app/api/upload/photo-profil/route.ts` | ⚡(v2.10) — pareil : `Erreur lors de l'upload — …` |

**Sécurité** : aucun secret ne figure dans ces messages (l'API secret
n'apparaît jamais dans une erreur Cloudinary — seulement la cause du refus :
cloud name introuvable, clé invalide, signature refusée…).

**⚠️ À faire CÔTÉ NETLIFY (pas dans le code)** : la cause la plus probable de
ton échec est la variable `CLOUDINARY_CLOUD_NAME`. La bonne valeur est le
champ **« Cloud name »** du dashboard Cloudinary (un code court, ex.
`dk5a8bcde`) — PAS le champ « Root » qui figure à côté de l'API Key / API
Secret (c'est le dossier racine de la Media Library, autre chose !). Après
correction : Deploys → Trigger deploy (les variables ne sont lues qu'au
build). Voir `LISEZ-MOI-V2.10.md` pour la checklist complète.

---

## v2.9 — L'onglet « Aimés » du profil (exo 10, implémenté en ligne)

**Une seule fonctionnalité, demandée explicitement** : le profil en ligne ne
devait plus montrer « Bientôt disponible » sur le 4ᵉ onglet. L'exo 10 reste
un exercice d'apprentissage EN LOCAL — sa solution est désormais visible dans
le code (marquée ⚡(v2.9)), à comparer avec TA version quand tu voudras.

**Aucun changement de schéma** : la table `Like` existait déjà — rien à
pousser sur Neon, aucun `db push` nécessaire, aucun risque pour les données
en ligne.

| Fichier | Changement |
|---|---|
| `src/types/index.ts` | ⚡(v2.9) — `ProfilPublic.aimes?: PostAvecAuteur[]` (optionnel comme `commentaires`/`reposts` : seule la PAGE profil le remplit) |
| `src/app/profil/[pseudo]/page.tsx` | ⚡(v2.9) — la requête de l'exo 10 : `db.like.findMany({ where: { utilisateurId: profilVisité }, include: { post: { include: INCLUDES_POST } } })` + tri JavaScript sur `post.createdAt` (le modèle Like n'a pas de date) + les IDs aimés ajoutés au calcul des drapeaux `aimeParMoi`/`repartageParMoi` du visiteur connecté |
| `src/components/profil/contenu-onglet-profil.tsx` | ⚡(v2.9) — l'onglet « aimes » rend de vraies `CartePost` (comme « Publications ») + état vide avec cœur ; fin du placeholder |
| `src/components/profil/page-profil-client.tsx` | ⚡(v2.9) — transmet `aimes={profil.aimes ?? []}` au contenu des onglets |

**Le piège de l'exo, résolu dans le code** (à lire quand tu feras l'exo en
local) :
1. **le `where` vise le profil VISITÉ** (`utilisateurCible.id`), pas
   l'utilisateur connecté ;
2. **le tri** : pas de `orderBy` possible sur Like (pas de colonne date) →
   tri JS après chargement ;
3. **les drapeaux** : les cœurs des cartes de l'onglet Aimés doivent
   refléter MES likes à moi (visiteur), pas ceux du profil — d'où l'ajout
   des IDs aimés dans `idsPosts` avant les requêtes de drapeaux ;
4. bonus v2.8 hérité : les cartes de cet onglet comptent les **vues**
   comme partout (carte affichée 1 s → vue).

---

## v2.8 — Reprise locale + compteurs de vues + onglets profil + thème maison

**Trois chantiers dans une livraison** : (1) débloquer le dev local cassé
après le premier déploiement Netlify, (2) les compteurs de vues de bout en
bout, (3) compléter les onglets de la page profil. Plus le remplacement de
next-themes.

### 1. Le dev local cassé (l'incident, et le vaccin)

**Symptômes** : `bun run dev` refusait de démarrer avec
`Error validating datasource db: the URL must start with the protocol
postgresql://` — alors que le `.env` local pointait bien vers SQLite.

**La cause** : le schéma du dépôt était resté sur `provider =
"postgresql"`. Le premier build Netlify s'est bien passé, mais le script
`build-netlify.sh` (v2.5) modifiait `prisma/schema.prisma` EN PLACE — et le
schéma basculé a fini dans la copie locale/dépôt. En local, le client Prisma
généré exigeait alors une URL PostgreSQL.

**Le vaccin (dans `scripts/build-netlify.sh`)** :
| Protection | Effet |
|---|---|
| Auto-réparation au démarrage | si le schéma traîne en `postgresql`, il est REMIS en `sqlite` avant toute chose |
| Sauvegarde + `trap … EXIT` | le schéma est restauré QUOI QU'IL ARRIVE (succès, échec, Ctrl-C) — un lancement accidentel en local ne laisse plus de trace |
| `prisma db push` ⚡(v2.8) | le build applique le schéma à la BDD PostgreSQL de prod (indispensable depuis VuePost : la table doit exister en prod) |

### 2. Les compteurs de vues (de bout en bout)

**La définition retenue** (la même que X) : une vue = la publication reste
**affichée à l'écran** (à au moins 50 %) **pendant 1 seconde** — dans le fil
OU en page détail. Voir suffit, pas besoin de cliquer ; ouvrir le détail
compte aussi. Comptée **une seule fois par personne et par post**.

| Fichier | Changement |
|---|---|
| `prisma/schema.prisma` | ⚡(v2.8) — `Post.vues` (le compteur affiché) + modèle `VuePost` (le registre : `@@unique([postId, utilisateurId])` = zéro double comptage, par la BDD elle-même) |
| `src/app/api/posts/[id]/vue/route.ts` | **AJOUT** : POST enregistre la vue — création dans VuePost (P2002 = déjà vue → aucun incrément) + `increment: 1` sur `Post.vues` ; répond toujours le compteur exact |
| `src/hooks/use-enregistrer-vue.ts` | **AJOUT** : IntersectionObserver (seuil 50 %) + minuteur 1 s (annulé si la carte sort de l'écran) + garde-fou `sessionStorage` ; renvoie `nbVues` à jour |
| `src/components/posts/carte-post.tsx` | ⚡(v2.8) — ref du hook sur l'`<article>` ; le « 0 » en dur devient `{nbVues}` |
| `src/components/posts/carte-post-detaillee.tsx` | ⚡(v2.8) — idem ; le toast « Vues — à venir » disparaît au profit du vrai compteur |
| `src/types/index.ts` + `src/lib/serialisation-post.ts` | ⚡(v2.8) — `nbVues` voyage avec chaque post sérialisé |
| `src/app/profil/[pseudo]/page.tsx` | ⚡(v2.8) — `db.post.aggregate({ _sum: { vues: true } })` → total des vues du profil |
| `src/components/profil/bandeau-profil.tsx` | ⚡(v2.8) — « X vues » dans la ligne des compteurs |
| `scripts/seed.ts` | ⚡(v2.8) — compteurs de départ plausibles + 5 lignes VuePost (dont celles d'awa : preuve vivante du dédoublonnage) |

### 3. Les onglets « Commentaires » et « Reposts » du profil

Plus de « Bientôt disponible » sur deux des quatre onglets. (L'onglet
« Aimés » reste volontairement l'**exo 10** de l'apprenti.)

| Fichier | Changement |
|---|---|
| `src/app/profil/[pseudo]/page.tsx` | ⚡(v2.8) — charge les 20 derniers commentaires (avec post parent allégé) et les 20 derniers reposts ; les drapeaux aimé/repartagé couvrent AUSSI les posts repostés |
| `src/components/profil/contenu-onglet-profil.tsx` | ⚡(v2.8) — onglet Commentaires : ligne avatar + texte + carte « En réponse à @x : « extrait » » cliquable ; onglet Reposts : réutilise `ElementFilCarte` (même rendu que le feed) ; états vides dédiés |
| `src/types/index.ts` | ⚡(v2.8) — `CommentaireProfil` ; `ProfilPublic.commentaires?` / `.reposts?` |
| `src/components/profil/page-profil-client.tsx` | ⚡(v2.8) — transmet les nouvelles données |

### 4. Le thème maison (fin de next-themes)

**Pourquoi** : next-themes 0.4.6 (dernière version) rend une balise
`<script>` depuis un composant client — React 19.2 (livré avec Next.js 16)
le refuse en console :
`Encountered a script tag while rendering React component…`. Aucun
correctif publié → on écrit le gestionnaire nous-mêmes (~90 lignes lisibles
et commentées, zéro dépendance).

| Fichier | Changement |
|---|---|
| `src/components/fournisseur-theme.tsx` | ⚡(v2.8) — RÉÉCRIT : contexte + localStorage + suivi du thème OS (`prefers-color-scheme`) + `useTheme()` (même signature qu'avant) |
| `src/app/layout.tsx` | ⚡(v2.8) — mini-script anti-flash rendu côté SERVEUR (là où un script s'exécute vraiment) ; le provider ne prend plus de props |
| `src/components/layout/bouton-theme.tsx` + `src/components/ui/sonner.tsx` | ⚡(v2.8) — seul l'import change (`@/components/fournisseur-theme`) |
| `package.json` | `next-themes` retiré ; `next` aligné sur 16.4.6 (la version qui tourne sur la machine de l'apprenti) |

### 5. Documentation

| Fichier | Changement |
|---|---|
| `EXERCICES-PRATIQUE.md` | **Exo 9 = LA barre gauche de la page d'actualité** (précision de l'apprenti : c'est bien celle-là qu'il visait — l'exo est enrichi : snippet d'intégration, pièges, déconnexion). **Exo 13** devient une VARIANTE « colonne gauche du profil ». « Pour aller plus loin » : le compteur de vues devient « vues anonymes ». Tableau des systèmes à jour |
| `LISEZ-MOI-V2.8.md` | **AJOUT** : mode d'emploi de la mise à jour (fichiers à remplacer, `bun install`, `db:push`, `db:seed` optionnel, puis `git push` → Netlify) |

**Migration nécessaire** : OUI — `bun run db:push` en local (ajoute
`Post.vues` + la table `VuePost`, sans perdre de données). Côté prod, le
`db push` intégré au build Netlify s'en charge au premier déploiement.

## v2.7 — Build Netlify réparé : le type-check restreint au code vivant

**Contexte** : premier déploiement Netlify réel — le build échouait à la
TOUTE dernière étape (`Running TypeScript`). Tout le reste fonctionnait :
dépendances, bascule PostgreSQL, `prisma generate`, compilation (6,4 s).

**La cause, en deux mots** : le `tsconfig.json` déclarait
`"include": ["**/*.ts", "**/*.tsx"]` → le type-check analysait TOUT le
repo, y compris les **273 fichiers d'archives** (`Dossier/` + le dossier
extrait `Wakhtaane actu v2.3 .zip/`) dont les vieilles props ne matchent
plus l'API v2.4 (`postsInitiaux` → `elementsInitiaux`).

| Fichier | Changement |
|---|---|
| `tsconfig.json` | ⚡(v2.7) — `include` restreint au **code vivant** (`src/**`, `scripts/**`, fichiers `.ts` de la racine) : les archives du repo, présentes ou FUTURES, ne sont plus jamais type-checkées. Plus robuste que d'exclure les archives une par une : le premier essai (exclure `Dossier` seul) a resaqué sur la 2e archive (`Wakhtaane actu v2.3 .zip`) dès le build suivant. |
| `src/components/layout/layout-feed1.tsx` | ⚡(v2.7) — import mort `framer-motion/client` retiré (auto-import accidentel, jamais utilisé, paquet non installé — les `<div>` du fichier sont du JSX natif). |
| `src/components/ui/chart.tsx`, `calendar.tsx`, `resizable.tsx` | Supprimés : générés par `shadcn add` pour d'anciennes versions de recharts / react-day-picker / react-resizable-panels, ne compilaient plus, jamais importés. Régénérables en une commande si besoin. |

**La leçon à retenir** : `next build` = 2 étapes distinctes. La
**compilation** part de `src/app/` et suit les imports (les archives ne
sont importées par personne → ignorées). Le **type-check** s'applique à
tout le périmètre du tsconfig — et les archives importent `@/...`, un
alias qui pointe vers le `src/` VIVANT → leurs vieilles props cassent.

**Vérifié** : pipeline complet `scripts/build-netlify.sh` (bascule
PostgreSQL → generate → build) exécuté sur un clone frais du repo GitHub
→ « Build terminé ✅ ». Corrections livrées dans
`download/wakhtaane-corrections-build/` (tsconfig + layout-feed1 +
LISEZ-MOI) : il reste à les pousser sur GitHub, Netlify redéploiera tout
seul.

## v2.6 — Doc uniquement : l'Exo 13 (colonne gauche du profil)

| Fichier | Changement |
|---|---|
| `EXERCICES-PRATIQUE.md` | **Ajout de l'exo 13** « La colonne gauche de la page profil » — le gouffre laissé volontairement libre pour l'apprenti : mesures réelles (672 px centrée, 384 px vides de chaque côté à 1440 px), pattern 2 colonnes de `layout-feed.tsx`, pièges (les DEUX `return` de la page, colonne hors du `main`, `hidden lg:block`, `sticky` + `self-start`) et le bonus wrapper client/serveur (`BarreLaterale` exige `onOuvrirModal`). Aucun code d'app modifié. |

## v2.5 — Déploiement Netlify (Cloudinary + PostgreSQL + netlify.toml)

**L'app peut partir en ligne.** Voir `GUIDE-DEPLOIEMENT-NETLIFY.md` (guide
pas à pas : GitHub → Neon → Cloudinary → Netlify).

**Fichiers AJOUTÉS** :

| Fichier | Rôle |
|---|---|
| `netlify.toml` | Config du déploiement : build via script, plugin `@netlify/plugin-nextjs` (SSR + API routes), Node 22, en-têtes de sécurité |
| `scripts/build-netlify.sh` | Bascule `provider = "sqlite"` → `"postgresql"` sur le serveur de build (le schéma local reste SQLite), installe, `prisma generate`, `next build` |
| `src/lib/stockage-images.ts` | LE point de passage des images : sharp (EXIF + resize + WebP) puis disque en dev **OU Cloudinary en prod** (upload signé SHA1 sans SDK). Les routes d'upload ne savent plus où ça atterrit — c'est le but |
| `src/types/stockage-images.ts` | Type `ResultatImage` (côté serveur uniquement) |
| `.env.example` | Toutes les variables documentées (DATABASE_URL, JWT_*, CLOUDINARY_*, NEXT_PUBLIC_URL_SITE) |
| `GUIDE-DEPLOIEMENT-NETLIFY.md` | Guide complet (~45 min, 0 FCFA) + tableau des problèmes connus |

**Fichiers MODIFIÉS** :

| Fichier | Changement |
|---|---|
| `src/app/api/upload/post-images/route.ts` | ⚡(v2.5) — le pipeline sharp/écriture part dans `stockage-images.ts` ; comportement dev identique |
| `src/app/api/upload/photo-profil/route.ts` | ⚡(v2.5) — idem + validation par type MIME (et plus par extension de nom) + compression 500px + suppression de l'ancienne photo conservée (l'idée de l'apprenti, gardée) |
| `src/app/layout.tsx` | ⚡(v2.5) — métadonnées sérieuses : title/template, OpenGraph (partage WhatsApp/Discord), `metadataBase` via `NEXT_PUBLIC_URL_SITE`, favicon `/logo.svg` (le fichier existe désormais) |

## v2.4 — CRUD complet : modifier un post, éditer son profil, fil fusionné

**La fusion des deux pistes : la base est la version de l'apprenti (zip
« Wakhtaane actu v2.3 »), corrigée et complétée.** Son travail conservé :
`FenetrePost` (le composeur renommé), `ApercuMedias`, le menu options avec
son « Copier le lien » fonctionnel, le « Signaler » gracieux, la barre
haute avec `onOuvrirModal`, `photo-profil/route.ts`, `logo.svg`,
`robots.txt`, les routes légales du proxy.

**Bugs corrigés chez l'apprenti** (rien de grave — toutes des éraflures de
fusion) :

| Fichier | Bug |
|---|---|
| `src/app/api/posts/route.ts` | **Erreur de syntaxe** : `const esLikes, mesReposts] =` (crochet ouvrant perdu) — le projet ne compilait plus |
| `src/components/layout/layout-feed.tsx` | **Erreur de syntaxe** (`odalOuvert`) + le bouton « + » ouvrait `modalOuvert` alors que le composeur écoutait `fenetreOuverte` : le clic ne faisait RIEN. Un seul état `composeurOuvert` désormais |
| `src/components/posts/fenetre-post.tsx` | Import mort de `@/lib/db` (Prisma) dans un composant CLIENT → build cassé |
| `src/components/posts/carte-post-detaillee.tsx` | Like et repost de la page détail régressés en toasts « à venir » (ils fonctionnaient en v2.0) → rebranchés (`useAimerPost` + `ActionsRepost`) + le VRAI menu options (Modifier/Supprimer/Copier le lien) à la place du toast |
| `src/components/profil/bandeau-profil.tsx` + `profil/[pseudo]/page.tsx` + `page-profil-client.tsx` | Bouton « Suivre » régressé en désactivé « à venir », compteurs `nbAbonnes: 0 // A faire` → système v2.2 rétabli (hook + vrais compteurs + `abonneParMoi`) |
| `src/app/api/posts/[id]/aimer/route.ts` | Garde-fou 404 retiré (liker un id inexistant → 500 opaque) → rétabli ; typo `exitstant` → `existant` |
| `src/app/page.tsx` | Gros bloc commenté mort (avec imports vers des fichiers `*1.tsx` supprimés) → nettoyé |
| `src/app/connexion/page.tsx` + `inscription/page.tsx` | `useSearchParams()` sans `<Suspense>` → **le build de prod échouait** (invisible en dev). Enveloppé dans Suspense |
| 11 fichiers | Fins de ligne Windows (CRLF) → normalisées LF |
| `ui/calendar.tsx`, `ui/chart.tsx`, `ui/resizable.tsx` | Supprimés : ajoutés par `shadcn add` mais jamais utilisés, et `calendar` avait une erreur de typage (react-day-picker v10) qui **cassait le build**. Régénérables en une commande si besoin |
| fichiers `*1.tsx`, `proxy1.ts`, `page2.tsx`, `route1.ts`, `ind (2) interract/` | Sauvegardes numérotées supprimées du projet (elles restent dans tes zips) |

**Fonctionnalités ⚡(v2.4)** :

| Fichier | Changement |
|---|---|
| `src/lib/elements-fil.ts` | **AJOUT** : le chargeur du FIL FUSIONNÉ (posts + reposts sans texte, triés par date) avec pagination EXACTE (top N de chaque source → fusion → découpe) et filtre `abonnements` (les gens que je suis + moi) |
| `src/types/index.ts` | **AJOUT** : type `ElementFil` (post ou repost avec reposteur + date de tri) ; types `ProfilPublic`/`CompteursProfil` rétablis (partagés) |
| `src/app/api/posts/route.ts` | GET réécrit : renvoie `{ elements, total }` + paramètre `?filtre=tout\|abonnements` ; POST inchangé (mêmes règles) |
| `src/app/page.tsx` | Charge le fil fusionné via `chargerElementsFil` (même logique que l'API — zéro duplication) |
| `src/components/posts/element-fil.tsx` | **AJOUT** : l'enveloppe « X a repartagé » au-dessus de la CartePost |
| `src/components/posts/feed.tsx` | **ONGLETS « Pour toi / Abonnements »** + états `elements`/`onglet` (le terrain de l'exo « Afficher plus ») + Actualiser par onglet |
| `src/app/api/posts/[id]/route.ts` | **AJOUT PATCH** : modifier SON post (texte + remplacement complet des images) — mêmes validations que POST, transaction, garde-fous 401/403/404/400 |
| `src/components/posts/modal-edition-post.tsx` | **AJOUT** : fenêtre « Modifier » pré-remplie (texte + images existantes retirables + nouvelles via le hook partagé) → PATCH |
| `src/components/posts/menu-options-post.tsx` | Item « Modifier » (auteur uniquement) qui ouvre le modal — le CRUD post est COMPLET |
| `src/app/api/utilisateurs/moi/route.ts` | **AJOUT PATCH** : modifier son profil (prénoms, nom, bio) — le pseudo/email restent fixes (identifiants) |
| `src/components/profil/modal-edition-profil.tsx` | **AJOUT** : « Modifier le profil » (photo via upload immédiat + champs texte) |
| `src/components/profil/bandeau-profil.tsx` | « Modifier le profil » branché + Suivre/Suivi rétabli + type partagé |
| `src/components/posts/zone-commentaires.tsx` | `chargement` démarre à true (fini le flash « aucun commentaire » avant le chargement) |

**Aucune migration nécessaire** : aucun modèle du schéma n'a changé.

**Tests réalisés** (build prod + serveur + curl) : build vert ; feed fusionné
(7 posts + 1 repost triés) ; filtre abonnements (khadija, qui ne suit
personne, ne voit que ses posts) ; PATCH post (200/400/403/401 selon le
cas) ; PATCH profil (200/400/401) ; upload (PNG 1,3 Mo → WebP 946 octets) ;
like/unlike/idempotence/404 ; middleware (307 vers /connexion?suivant=/) ;
pages publiques ; onglets du feed rendus.

## v2.3 — Images dans la citation + page À propos + exercices détaillés

**Trois chantiers : le repost avec texte gère les images (comme le composeur
de publication), la page `/a-propos` de l'exercice 1 est corrigée, le fichier
d'exercices est enrichi.**

| Fichier | Marqueur | Changement |
|---|---|---|
| `src/app/api/upload/post-images/route.ts` | ⚡(v2.3) | **AJOUT — il manquait !** Le ComposeurModal appelait déjà cette route, elle n'existait pas. Auth + validation (types MIME, 8 Mo, max 4) + sharp (EXIF, resize 1600px, WebP q82) + écriture `public/uploads/posts/` → renvoie `{ medias: [{ url, largeur, hauteur }] }`. |
| `src/hooks/use-upload-images.ts` | ⚡(v2.3) | **AJOUT** : hook d'upload partagé (medias + spinner + ref input caché + sélection/retrait/reset). Réponse au « pourquoi ne pas réutiliser le composeur ? » : on extrait le cerveau commun au lieu de dupliquer. |
| `src/components/posts/previews-medias.tsx` | ⚡(v2.3) | **AJOUT** : grille d'aperçus partagée (2 colonnes + bouton X), utilisée par les deux composeurs. |
| `src/components/posts/composeur-modal.tsx` | ⚡(v2.3) | **REFACTORING** : la logique d'upload (~60 lignes inline) déménage dans `useUploadImages` ; les aperçus dans `PreviewsMedias`. Comportement inchangé pour l'utilisateur, code partagé avec la citation. |
| `src/components/posts/menu-repost.tsx` | ⚡(v2.3) | Le composeur de citation gère les images : bouton 📷, aperçus, envoi `{ contenu, medias, citePostId }` ; publication possible avec texte OU image(s) (même règle que POST /api/posts). |
| `src/app/a-propos/page.tsx` | ⚡(v2.3) | **AJOUT (correction de l'exo 1)** : en-tête sticky + verre dépoli, couleurs du thème (tokens), grid responsive, cartes `bg-card` avec `hover:-translate-y-1.5`, icônes lucide (les PNG de `/icones/` n'existaient pas), icônes marques SVG inline (lucide ne les fournit plus), Server Component sans `"use client"`, `metadata`. Chaque classe CSS commentée — fichier-mémo pour les prochains exercices. |
| `src/proxy.ts` | ⚡(v2.3) | `/a-propos` déclaré explicitement dans `PREFIXES_PUBLICS` (il « tombait au bout » avant — public de fait, public d'intention désormais). |
| `EXERCICES-PRATIQUE.md` | — | Réécriture détaillée : section « qui voit quoi » (proxy.ts pas à pas), squelette de page réutilisable, « ce que tu peux ajouter concrètement » sur chaque exo (data, snippets, classes), exo 1 marqué ✅ avec la liste des corrections. |
| `CHANGELOG.md` | — | **AJOUT** : cette entrée. |

**Aucune migration nécessaire** : aucun modèle du schéma n'a changé (`Media`
existait déjà ; les citations stockaient déjà leurs images comme un post
normal — seule l'UI de la citation ignorait les images).

## v2.2 — Abonnements + marqueurs

**Le bouton « Suivre » du profil est branché, les compteurs sont réels.**

| Fichier | Marqueur | Changement |
|---|---|---|
| `src/app/api/utilisateurs/[pseudo]/abonnements/route.ts` | ⚡(v2.2) | **AJOUT** : GET (état + compteurs + listes `?liste=abonnes\|abonnements`), POST (suivre, idempotent), DELETE (ne plus suivre). Anti auto-suivi (400). |
| `src/hooks/use-abonnement.ts` | ⚡(v2.2) | **AJOUT** : hook optimiste (Suivre/Suivi), même squelette que `use-aimer-post`. |
| `src/components/profil/bandeau-profil.tsx` | ⚡(v2.2) | Bouton « Suivre » réel (était désactivé/TODO) : Suivre / Suivi / invitation connexion pour visiteur. Compteur « abonnés » live. `router.refresh()` après bascule. |
| `src/app/profil/[pseudo]/page.tsx` | ⚡(v2.2) | Compteurs `nbAbonnes`/`nbAbonnements` réels (étaient à 0 en dur) + calcul `abonneParMoi` + type partagé `ProfilPublic`. |
| `src/components/profil/page-profil-client.tsx` | ⚡(v2.2) | Passe `abonneParMoi` au BandeauProfil ; type partagé. |
| `src/app/api/utilisateurs/[pseudo]/route.ts` | ⚡(v2.2) | Compteurs réels + `abonneParMoi` dans la réponse + type partagé (correction du champ `nbAbonnement` → `nbAbonnements`). |
| `src/types/index.ts` | ⚡(v2.2) | Types partagés `ProfilPublic` + `CompteursProfil` (l'interface était recopiée à 3 endroits). |
| `EXERCICES-PRATIQUE.md` | — | Ligne « Abonnements » dans le tableau + **exo 11** (listes abonnés/abonnements, API prête) + « Timeline Abonnements » dans Pour aller plus loin. |
| `scripts/check-db.ts` | ⚡(v2.2) | **AJOUT utilitaire** : `bun run scripts/check-db.ts` — compte les lignes de chaque table (vérif rapide du seed). |
| `CHANGELOG.md` | — | **AJOUT** : ce fichier. |

**Aucune migration nécessaire** : le modèle `Abonnement` existait déjà dans le
schéma depuis v2.0 (la table est créée par `bun run db:push` / le seed).

## v2.1 — Doc uniquement

| Fichier | Changement |
|---|---|
| `EXERCICES-PRATIQUE.md` | Ajout de l'exo 9 « colonne de navigation gauche » (idée de l'apprenti) — renumérotation de l'exo Aimés (10). |

## v2.0 — Interactions : commentaires, likes, reposts, citations

**Tout est branché de bout en bout (API + BDD + UI).**

**Fichiers AJOUTÉS** (marqueur ⚡(v2.0) en tête de fichier) :

| Fichier | Rôle |
|---|---|
| `prisma/schema.prisma` (modèles ajoutés) | `Like`, `Commentaire` (self-relation `repondAId`), `Repost`, `Abonnement`, `Post.citePostId` |
| `src/lib/serialisation-post.ts` | sérialiseur partagé Post → JSON (compteurs, drapeaux, citation récursive) |
| `src/app/api/posts/[id]/aimer/route.ts` | POST/DELETE like (route de référence) |
| `src/app/api/posts/[id]/commentaires/route.ts` | GET liste plate + POST commentaire/réponse (aplati à 1 niveau façon X) |
| `src/app/api/posts/[id]/repartager/route.ts` | POST/DELETE repost sans texte |
| `src/hooks/use-aimer-post.ts` | hook like optimiste |
| `src/hooks/use-repartager-post.ts` | hook repost optimiste |
| `src/components/posts/zone-commentaires.tsx` | zone commentaires + fils indentés + « En réponse à @x » |
| `src/components/posts/menu-repost.tsx` | menu Reposter/Citer + composeur de citation |
| `scripts/seed.ts` (interactions) | likes, commentaires imbriqués, repost, abonnements, citation de test |

**Fichiers MODIFIÉS** (marqueurs ⚡(v2.0) au-dessus des blocs concernés) :

| Fichier | Bloc marqué |
|---|---|
| `src/types/index.ts` | compteurs/drapeaux `PostAvecAuteur`, `citePost`, `CommentaireAvecAuteur` |
| `src/app/api/posts/route.ts` | GET enrichi (compteurs + drapeaux anti-N+1), POST citation (`citePostId`) |
| `src/app/api/posts/[id]/route.ts` | GET enrichi (drapeaux aimé/repartagé) |
| `src/components/posts/carte-post.tsx` | POST CITÉ (« carte dans la carte » **cliquable** vers `/post/[id]`) + like/repost branchés |
| `src/components/posts/carte-post-detaillee.tsx` | POST CITÉ version détail + zone commentaires + actions |

**Repost avec texte — réponse à la question « aperçu + clic ? »** : OUI, c'est
déjà le système actuel. Un post-citation affiche le post d'origine en bas de
son texte (avatar, @pseudo, date, texte tronqué dans le fil / complet en page
détail, mini-grille d'images), le tout dans un `<Link>` vers `/post/[id]` du
post cité — et si le post d'origine a été supprimé : « Cette publication cite
un post qui n'existe plus » (`onDelete: SetNull`).

## v1.x — Remise en route (avant les marqueurs)

Étape historique, sans marqueurs ⚡ (les corrections de l'époque sont notées
dans le code avec des commentaires `🛠 BUG CORRIGÉ` / `📌`) :

- dépendances manquantes réinstallées (jsonwebtoken, vaul, sharp, @radix-ui/*)
- moteur Prisma Windows → régénéré pour Linux (client dans `src/generated`)
- base SQLite de dev + `scripts/seed.ts` (3 utilisateurs : awa / moussa / khadija,
  mot de passe `motdepasse123`)
- correctifs auth (inscription/connexion/deconnexion/me), feed, composeur,
  grille d'images, page profil, menu options
- résumé : voir `GUIDE-INSTALLATION-COMPLET.md` et `INSTALLATION-ETAPE2.md`
