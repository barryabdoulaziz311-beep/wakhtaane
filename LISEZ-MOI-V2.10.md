# LISEZ-MOI — Mise à jour v2.10 (nouveau layout des posts + diagnostic des images)

Deux choses dans cette mise à jour : la mise en page des posts que TU as
proposée, et un diagnostic pour comprendre enfin pourquoi les images
échouent sur le site en ligne.

---

## 1. Le nouveau layout des posts (ta proposition, implémentée)

```
AVANT (style X)                     APRÈS (v2.10 — ta proposition)
[Avatar] Nom @pseudo · 2 h          [Avatar] Nom @pseudo · 2 h      [⋮]
         Texte indenté…             Texte — pleine largeur
         [image indentée]           [image — pleine largeur]
         ❤ 12  💬 3  🔁 5  👁 142    ❤ 12  💬 3  🔁 5  👁 142
```

C'était une bonne idée pour trois raisons :
1. **Cohérence** : la page de détail d'un post (`/post/[id]`) utilisait déjà
   ce pattern — le feed et le détail se ressemblent enfin ;
2. **Les images** profitent de TOUTE la largeur de la carte (adapté aux
   posts photo, et Wakhtâane vise un public plutôt Facebook que X) ;
3. Le code de la carte est plus simple (fini la colonne `flex-1` ouverte
   jusqu'en bas — l'ancienne source d'un bug de `</div>` orphelins).

Un seul fichier de code : `src/components/posts/carte-post.tsx` (marqué
`⚡(v2.10)`). Tout ce qui affiche des cartes (fil, profil, onglets Aimés,
reposts) hérite du nouveau look automatiquement.

---

## 2. Les images qui échouent — LA cause la plus probable (à corriger dans Netlify)

### Oui : c'est bien le « Cloud name » qu'il fallait mettre — pas « Root »

Tu as vu juste. Sur le dashboard Cloudinary, à côté de l'API Key et de
l'API Secret, le champ **« Root »** n'est PAS le cloud name : c'est le
« root folder », le dossier racine de ta Media Library (un réglage
d'organisation des fichiers). Le **Cloud name** est ce code court affiché
dans le champ « Cloud name » du dashboard (ex. `dk5a8bcde`), et on le
retrouve dans toutes tes URLs d'images :
`https://res.cloudinary.com/TON-CLOUD-NAME/image/upload/...`

**Ce qu'il faut faire (5 minutes, rien à installer)** :

1. Cloudinary → dashboard → copie la valeur du champ **Cloud name** ;
2. Netlify → ton site → **Site configuration → Environment variables** →
   `CLOUDINARY_CLOUD_NAME` → remplace « Root » par le vrai code ;
3. **Deploys → Trigger deploy → Clear cache and deploy site** (obligatoire :
   les variables ne sont lues qu'au moment du build) ;
4. Teste : publie un post avec une image → l'URL de l'image doit commencer
   par `res.cloudinary.com/TON-CLOUD-NAME/...`.

Si l'API Key / API Secret étaient aussi pris dans la même section que
« Root », vérifie-les au passage : ce sont les champs « API Key » et
« API Secret » du même tableau « Product Environment Credentials ».

### Et si ça échoue encore : le toast te dira POURQUOI (nouveau en v2.10)

Avant, tout échec d'upload renvoyait « Erreur pendant le chargement des
images » — impossible de distinguer un Cloudinary mal configuré d'autre
chose. La v2.10 fait remonter **la cause exacte** :

- dans le toast rouge affiché à l'écran ;
- ou dans les outils du navigateur : **F12 → onglet Réseau (Network) →
  clique la requête `post-images` en rouge → Réponse** → le message complet.

Exemples de ce que tu verras selon le problème :

| Message | Cause | Correction |
|---|---|---|
| `Cloudinary a refusé l'upload : cloud name XXX not found` | mauvais `CLOUDINARY_CLOUD_NAME` | le vrai « Cloud name » du dashboard |
| `Cloudinary a refusé l'upload : Invalid api_key` | mauvaise `CLOUDINARY_API_KEY` | reprendre l'API Key du dashboard |
| `Cloudinary a refusé l'upload : Invalid signature` | mauvais `CLOUDINARY_API_SECRET` | reprendre l'API Secret (ou le régénérer) |
| Autre chose (sharp, taille….) | le message le dira | — |

Aucun secret n'apparaît dans ces messages (jamais l'API Secret) — seulement
la cause du refus.

### Où sont les logs Netlify (ta question)

- **Erreurs de BUILD** : Netlify → ton site → onglet **Deploys** → clique
  sur un déploiement → **Deploy log** (tout le déroulé du build).
- **Erreurs à l'exécution** (nos routes API, les `console.error`) : les
  routes API Next.js sont déployées comme des fonctions Netlify → onglet
  **Functions** du site (rétention limitée sur l'offre gratuite).
- **Le plus simple** reste le toast détaillé de la v2.10 + F12 → Network :
  pas besoin de logs pour savoir ce qui se passe.

---

## 3. Appliquer la mise à jour (2 fichiers + 1 de code, GitHub à jour v2.9)

Comme pour la v2.9 : sur github.com → ton dépôt → **Add file → Upload
files** → glisse depuis le zip :

- `src/components/posts/carte-post.tsx` — le nouveau layout
- `src/app/api/upload/post-images/route.ts` — le diagnostic
- `src/app/api/upload/photo-profil/route.ts` — le diagnostic
- `CHANGELOG.md` (facultatif, pour la doc)

→ « Commit changes » → Netlify rebuild (~2 min). Puis fais la correction
CLOUDINARY_CLOUD_NAME ci-dessus (section 2) — elle concerne le panneau
Netlify, pas le code.

**Zéro changement de base de données** : pas de `db push`, pas de variable
d'env nouvelle.

---

## 4. Ton projet local

Comme toujours, ton local n'est pas touché par ce zip. Note pour plus tard :
le nouveau layout de `carte-post.tsx` est un EXCELLENT exercice de lecture —
compare l'ancien (dans ton local) et le nouveau (en ligne) : tu verras que
la version « en-tête + dessous » supprime toute l'imbrication de colonnes.
Quand tu feras `git pull`, tu l'auras automatiquement.

Les marqueurs : `rg "v2.10" src` depuis la racine.
