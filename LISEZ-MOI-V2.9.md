# LISEZ-MOI — Mise à jour v2.9 (l'onglet « Aimés » pour la version EN LIGNE)

> **Le principe de cette livraison** : tu continues tranquillement sur TON
> projet local dans VSCode (pour écrire et apprendre), et cette mise à jour
> part **directement sur l'app Netlify**, sans jamais toucher ton dossier
> local. Les deux vivent leur vie ; tu synchroniseras quand TU voudras.

---

## 1. Ce que contient cette mise à jour

**Une seule chose, celle que tu as demandée** : l'onglet « ❤ Aimés » du
profil affichait « Bientôt disponible » sur le site en ligne — c'était ton
exo 10. Il est maintenant **implémenté dans la version en ligne** :

| Ce qui marche désormais sur le site | Détail |
|---|---|
| Les posts aimés s'affichent | En vraies cartes (comme l'onglet Publications), avec compteurs likes/commentaires/reposts et **vues** |
| Le bon utilisateur | Ce sont les likes du **profil visité** (le @pseudo dans l'URL), pas les tiens |
| Les cœurs corrects | Le cœur de chaque carte reflète **TES** likes à toi (rose si tu as aussi aimé) |
| L'ordre | Du post le plus récent au plus ancien (le modèle Like n'a pas de date — tri sur la date du post) |
| L'état vide | « Aucune publication aimée pour l'instant » avec un cœur, si le profil n'a encore rien aimé |

**Zéro changement de base de données** : la table `Like` existait déjà →
pas de `db push` à faire sur Neon, pas de variable d'environnement à
ajouter, aucun risque pour les données en ligne.

**Ton exo 10 reste valable EN LOCAL** : `EXERCICES-PRATIQUE.md` garde
l'énoncé, avec une note qui pointe vers la solution (`⚡(v2.9)` dans le
code) — fais-le d'abord sans regarder, puis compare.

> Ce zip contient les fichiers modifiés des **v2.8 ET v2.9** (les fichiers
> communs — comme `page.tsx` du profil — sont à jour en v2.9). Si ton dépôt
> GitHub est déjà à la v2.8, seuls les 4 fichiers de la v2.9 changeront
> réellement ; s'il est encore avant, ce zip t'amène directement à la v2.9.
> La liste complète des changements : `CHANGELOG.md` → entrées v2.8 et v2.9.

---

## 2. Déployer sur Netlify SANS toucher ton projet local (5 minutes)

L'astuce : on déploie depuis un **deuxième dossier**, un clone neuf de ton
dépôt GitHub. Ton dossier VSCode habituel n'est pas ouvert, pas modifié.

```bash
# 1. Quelque part À CÔTÉ de ton projet (pas dedans !), clone ton dépôt :
git clone https://github.com/TON-PSEUDO/wakhtaane.git wakhtaane-netlify
cd wakhtaane-netlify

# 2. Extrais wakhtaane-v2.9.zip PAR-DESSUS ce dossier
#    (clic droit « Extraire tout » → ce dossier, en remplaçant les fichiers)

# 3. Pousse — Netlify rebuild tout seul (~2 min) :
git add .
git commit -m "v2.9 — onglet Aimés du profil"
git push
```

Vérifie ensuite sur ton URL Netlify : ouvre n'importe quel profil → onglet
« Aimés » → les posts aimés apparaissent.

**Variante sans terminal** (rapide — ⚠️ uniquement si ton dépôt GitHub est
DÉJÀ à la v2.8, sinon passe par le clone ci-dessus) : sur github.com, ouvre
ton dépôt → bouton **Add file → Upload files** → glisse depuis le zip :

- `src/types/index.ts`
- `src/app/profil/[pseudo]/page.tsx`
- `src/components/profil/contenu-onglet-profil.tsx`
- `src/components/profil/page-profil-client.tsx`

…puis « Commit changes » → Netlify rebuild. (Ajoute aussi
`CHANGELOG.md` et `EXERCICES-PRATIQUE.md` si tu veux garder la doc à jour
dans le dépôt.)

---

## 3. Et ton projet local, dans tout ça ?

**Il n'a pas bougé d'un octet** — tu continues dessus comme si de rien
n'était. Deux choses à savoir :

1. **Tes deux erreurs au lancement local** (le `provider = "postgresql"`
   qui traînait + l'erreur console `<script>` de next-themes) sont toutes
   les deux réglées **dans la v2.8** (voir `LISEZ-MOI-V2.8.md` : le build
   devient auto-réparant et next-themes est remplacé par notre propre
   fournisseur de thème). Le jour où tu synchroniseras ton local avec le
   dépôt (`git pull`), elles disparaîtront toutes seules.

2. **Le `git pull` ramènera l'onglet Aimés déjà fait** — c'est voulu
   (c'est la version en ligne). Si tu veux garder le plaisir de l'exo 10,
   fais-le dans ton local AVANT de tirer la mise à jour, puis compare ta
   solution avec celle en ligne : les 4 pièges sont listés dans
   `CHANGELOG.md` → v2.9. C'est un excellent auto-diagnostic.

---

## 4. Récap des marqueurs

Toutes les modifications de cette version portent `// ⚡(v2.9)` :

```bash
rg "v2.9" src            # depuis la racine du projet
```

Fichiers touchés : `src/types/index.ts`,
`src/app/profil/[pseudo]/page.tsx`,
`src/components/profil/contenu-onglet-profil.tsx`,
`src/components/profil/page-profil-client.tsx`, `CHANGELOG.md`,
`EXERCICES-PRATIQUE.md`.

Bonne continuation en local — les exos 9 (barre gauche du fil), 11
(listes abonnés/abonnements), 12 (« Afficher plus ») et 13 (variante
colonne profil) t'attendent toujours. 💪
