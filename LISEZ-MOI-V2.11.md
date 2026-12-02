# LISEZ-MOI — v2.11 : le nom centré + le dépôt réparé (ZIP COMPLET)

Cette mise à jour règle TROIS choses d'un coup :
1. **Ton build Netlify qui échoue** (`Can't resolve 'next-themes'` × 3) ;
2. **Les vues qui restent à 0** en ligne ;
3. **Le nom « Wakhtâane » centré** dans la barre haute (ta demande).

Les points 1 et 2 ont la MÊME cause : ton dépôt GitHub n'a reçu qu'une
PARTIE des fichiers lors des téléversements précédents. Cette fois, le zip
contient **l'état complet** — on le téléverse EN ENTIER, une bonne fois.

---

## 1. Pourquoi le build échouait (ce n'est PAS ta variable Cloudinary)

L'erreur `Module not found: Can't resolve 'next-themes'` veut dire : « le
code demande la bibliothèque next-themes, mais elle n'est plus installée ».

Ton dépôt est dans un état MIXTE :
- le `package.json` du dépôt est le NEUF (v2.8 : next-themes enlevé, remplacé
  par notre gestionnaire de thème maison) ;
- mais `fournisseur-theme.tsx`, `bouton-theme.tsx` et `sonner.tsx` sont
  restés les ANCIENS — eux importent encore `next-themes`.

Résultat : le code demande une bibliothèque que le package.json n'installe
plus → le build plante. Ta variable Cloudinary est innocente (le build
plante bien AVANT de s'en servir). Le site reste en ligne sur l'ANCIEN build
(Netlify garde le dernier build réussi tant que le nouveau échoue).

## 2. Pourquoi les vues restent à 0 (ce n'est pas une erreur du code)

Le système de vues (v2.8) est complet : le hook qui détecte qu'une carte
reste affichée 1 seconde, l'API qui compte une seule fois par personne et
par post, le total sur le profil. **Testé à l'instant en local** : une
utilisatrice qui n'avait jamais vu le fil → ses cartes visibles passent de
18 à 19 et de 11 à 12 ; une utilisatrice qui les avait déjà vues → rien ne
bouge (dédoublonnage).

Mais dans ton dépôt, les fichiers qui DÉCLENCHENT le comptage
(`carte-post.tsx` v2.8+, `use-enregistrer-vue.ts`, `api/posts/[id]/vue/`)
ne sont jamais arrivés en ligne — seuls la page profil et les onglets y
sont arrivés. D'où : onglets Aimés/Commentaires ✓ qui marchent, mais
compteurs figés à 0 (la page profil affiche la somme de la base… qui ne
bouge jamais puisque personne n'enregistre les vues).

À retenir aussi : seules les vues de membres **connectés** sont comptées,
et **1 seule fois par personne et par post**. Si tu testes seul·e, tu ne
verras tes propres compteurs bouger qu'une seule fois par post — ensuite
ils restent stables pour toi (c'est voulu).

## 3. Ce que contient cette mise à jour (le zip va à la ligne « v2.11 » du CHANGELOG)

En plus des fichiers qui réparent tout, UNE nouveauté de code :

**Le nom « Wakhtâane » centré dans la barre haute** — Wakh en teal + tâane
en ambre, toujours parfaitement centré (même sur mobile), cliquable →
retour au fil. La recherche déménage du centre vers la droite (compacte,
visible sur grand écran uniquement), le logo reste à gauche. C'est le
pattern `absolute left-1/2 -translate-x-1/2` — commenté pas à pas dans le
fichier pour ton apprentissage.

## 4. COMMENT APPLIQUER — IMPORTANT, lis bien cette fois 😄

La méthode « je glisse quelques fichiers sur github.com » est ce qui a mis
le dépôt dans cet état mixte. On fait proprement :

### Méthode recommandée (terminal, 5 minutes)

```bash
# 1. À CÔTÉ de ton projet local (pas dedans), clone ton dépôt :
cd Chemin/Vers/Tes/Projets
git clone https://github.com/barryabdoulaziz311-beep/wakhtaane.git wakhtaane-netlify
cd wakhtaane-netlify

# 2. Extrais wakhtaane-v2.11.zip PAR-DESSUS ce dossier
#    (clic droit sur le zip → Extraire tout → choisir wakhtaane-netlify,
#     accepter le remplacement des fichiers)

# 3. Vérifie que tout y est (doit afficher ~26 fichiers modifiés/ajoutés) :
git status

# 4. Pousse :
git add .
git commit -m "v2.11 — état complet : thème maison, vues, onglets, layout posts, nom centré"
git push
```

→ Netlify rebuild tout seul. Les étapes du build que tu connais :
bascule PostgreSQL → db push (rien à faire, ta base est déjà à jour) →
build Next.js. Cette fois il passera.

### Variante github.com (si vraiment pas de terminal)

1. Décompresse le zip quelque part ;
2. Sur ton dépôt → **Add file → Upload files** ;
3. Glisse TOUT le contenu décompressé : les fichiers de la racine
   (`package.json`, `bun.lock`, `CHANGELOG.md`…) ET les dossiers `prisma/`,
   `scripts/`, `src/` ;
4. GitHub doit annoncer **26 fichiers** (regarde le compteur en bas de la
   page de commit) — si tu en vois moins, des fichiers ont été ratés :
   recharge et recommence ;
5. « Commit changes ».

### Après le déploiement, vérifie

- [ ] La barre haute affiche « Wakhtâane » centré ;
- [ ] Les posts ont le nouveau layout (en-tête, image pleine largeur) ;
- [ ] Connecte-toi, ouvre le fil, attends 2 s → F5 → les compteurs de vues
      des cartes visibles ont +1 (puis restent stables pour toi) ;
- [ ] Profil → onglet « Aimés » → les posts aimés s'affichent ;
- [ ] Publie un post AVEC image → si ça échoue, le toast dit maintenant
      POURQUOI (Cloudinary) — avec le vrai « Cloud name » (le code court du
      dashboard, PAS « Root »), ça doit passer.

## 5. Ton projet local (VSCode)

Toujours pas touché — tu codes dessus tranquille. Quand tu voudras
récupérer tout cet état : `git pull` dans TON dossier, puis `bun install`
(package.json sans next-themes) et c'est tout (pas de migration : la table
des vues et la colonne vues, ton `db push` local les créera si besoin).

Le détail fichier par fichier : `CHANGELOG.md` → entrées v2.8 à v2.11.
