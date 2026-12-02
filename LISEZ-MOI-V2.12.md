# LISEZ-MOI — v2.12 : la chasse aux bugs (4 corrections + 2 conforts)

Cette version attaque TES retours du premier vrai usage du site. Tout a été
corrigé puis **testé dans un vrai navigateur** avant d'être empaqueté :

| # | Ce que tu as signalé | Statut |
|---|---|---|
| 1 | Barre haute desktop : les options (recherche, thème, +, profil) restent à gauche — tu veux le nom centré, le menu à gauche, LE RESTE À DROITE | ✅ corrigé + mesuré au pixel |
| 2 | Carte de post : plus d'espace entre le profil et le contenu, et les actions (like, comm…) étalées sur toute la largeur (space-between) | ✅ corrigé + mesuré |
| 3 | Supprimer un post → la page bascule sur la page détail du post supprimé → Not Found | ✅ corrigé (cause trouvée : propagation du clic) |
| 4 | Modifier un post → le modal s'ouvre puis se ferme tout seul, et la page détail se lance à chaque fois | ✅ corrigé (MÊME cause que le 3) |
| 5 | Répondre à une réponse (ex. répondre à Awa qui a répondu à Moussa) → marqué « réponse à Moussa » au lieu d'« réponse à Awa » | ✅ corrigé (client + API) |
| 6 | Inscription : ajouter « Confirmer le mot de passe » + pouvoir afficher/masquer le mot de passe | ✅ ajouté (inscription ET connexion) |

---

## 1. Les corrections, expliquées en une ligne chacune

1. **Barre haute** — le ressort invisible : le `flex-1` qui pousse les options
   vers la droite était masqué sur desktop (`md:hidden`). Plus masqué →
   options au bord droit, nom toujours centré, menu à gauche. Vérifié au
   pixel : centre du nom = 640/640 sur écran 1280 px ; mobile 390 px → 195/195.

2. **Carte de post** — `mt-1.5` → `mt-3` sous la ligne d'identité (le contenu
   respire), et suppression du `max-w-md` de la ligne d'actions : les 4
   actions se partagent maintenant TOUTE la largeur (782 px sur une carte de
   814 px, répartition régulière).

3. **Supprimer** — le clic sur « ... » traversait le bouton et remontait
   jusqu'à la carte (qui a `onClick` = ouvrir le post). Résultat : navigation
   vers la page détail PENDANT l'ouverture du menu. `e.stopPropagation()` sur
   le déclencheur, et c'est fini : plus de page Not Found après suppression.

4. **Modifier** — exactement la même cause : le modal s'ouvrait dans le fil,
   puis la navigation remplaçait le fil par la page détail → le modal
   disparaissait avec. Même correction : le modal reste ouvert, tu restes sur
   le fil, `router.refresh()` met la carte à jour.

5. **Réponses aux commentaires** — le bug était DOUBLE : le bouton « Répondre »
   d'une réponse visait toujours la racine du fil, ET l'API écrasait le
   destinataire réel par la racine à l'enregistrement. Désormais : l'API garde
   le parent DIRECT, et l'affichage regroupe sous la racine (le fil reste à un
   niveau d'indentation, façon X) avec l'étiquette du VRAI destinataire
   (« ↳ en réponse à @awa »). Testé avec le scénario exact
   Moussa → Awa → Khadija : la réponse de Khadija est bien « en réponse à
   @awa ». Les anciens commentaires déjà en base restent compatibles.

6. **Inscription** — nouveau champ « Confirmer le mot de passe » : vérifié
   AVANT tout envoi (si ça ne correspond pas → message rouge sous le champ,
   l'API n'est même pas contactée). Et un bouton œil 👁 sur les deux champs
   de mot de passe (afficher/masquer), aussi sur la page connexion.

Le détail complet, fichier par fichier : `CHANGELOG.md` → entrée **v2.12**.

---

## 2. COMMENT APPLIQUER — les DEUX zips, quel est lequel ?

Tu as demandé comment ça marche : voilà le principe, une fois pour toutes.

```
┌─────────────────────────┐        ┌──────────────────────────────┐
│ wakhtaane-v2.12-        │        │ wakhtaane-v2.12-local.zip    │
│ netlify.zip             │        │ (projet COMPLET, pour TA     │
│ (fichiers modifiés,     │        │  version locale dans VSCode) │
│  pour le dépôt GitHub)  │        │                              │
└───────────┬─────────────┘        └───────────────┬──────────────┘
            │                                      │
            ▼                                      ▼
   dossier wakhtaane-netlify               dossier de TON projet
   (le clone du dépôt GitHub)              wakhtaane (celui où tu
   → git add . / commit / push             codes et fais les exos)
            │                                      │
            ▼                                      ▼
   Netlify rebuild tout seul              bun install si besoin, et
   (~2 min) → site en ligne v2.12          c'est parti pour l'exo 10 🎯
```

### 2.1 Le zip NETLIFY (mise en ligne, ~5 minutes)

```bash
# 1. Va dans ton clone du dépôt (créé à la v2.11) :
cd Chemin/Vers/wakhtaane-netlify

# 2. Extrais wakhtaane-v2.12-netlify.zip PAR-DESSUS
#    (clic droit → Extraire tout → choisir wakhtaane-netlify,
#     accepter le remplacement)

# 3. Vérifie : ~9 fichiers doivent apparaître comme modifiés
git status

# 4. Pousse :
git add .
git commit -m "v2.12 — corrections bugs + confirmation mot de passe"
git push
```

→ Netlify rebuild tout seul. **Rien d'autre à faire** : pas de migration,
pas de variable à changer, pas de `db push` (aucun changement de schéma — la
colonne `repondAId` des commentaires existait déjà, on change seulement la
façon de la remplir et de l'afficher).

Variante github.com (sans terminal) : décompresse le zip → Add file →
Upload files → glisse TOUT (le contenu, pas le dossier) → GitHub doit
compter **9 fichiers** → Commit changes.

### 2.2 Le zip LOCAL (ton projet, l'exo 10 t'attend)

Ce zip contient le projet **complet** (toute l'appli à jour, v2.12 comprise)
avec UNE différence volontaire : **l'onglet « Aimés » du profil est remis à
l'état d'exercice** (placeholder « à faire »), comme avant la v2.9 — puisque
c'est l'exo 10 et que tu veux le faire toi-même. La solution reste visible en
ligne (wakhtaane.netlify.app) et dans le CHANGELOG v2.9 pour comparer après.

**Marche à suivre :**

1. **Sauvegarde d'abord** ton dossier local actuel (renomme-le
   `wakhtaane-backup` par exemple) — surtout si tu as déjà avancé d'autres
   exos dedans ;
2. Extrais `wakhtaane-v2.12-local.zip` dans un nouveau dossier `wakhtaane` ;
3. Copie depuis ton backup : le fichier `.env` (tes secrets locaux — le zip
   ne peut pas le contenir) et la base `prisma/db/…` si tu veux garder tes
   données de test ;
4. `bun install` puis `bun run dev` — et fais l'exo 10 tranquille.

**Si tu avais déjà avancé des exos** (2, 3, 4, 6, 7, 8, 9, 11, 12, 13…),
les fichiers concernés dans le zip local sont à l'état « non fait » : recopie
tes versions depuis ton backup pour les exos déjà terminés. Les exos qui
créent des fichiers NOUVEAUX (page 404, /explorer, /notifications…) n'ont
pas pu être écrasés — recopie juste ces fichiers, ils sont intacts dans ton
backup. La liste des fichiers cibles de chaque exo est dans
`EXERCICES-PRATIQUE.md`.

---

## 3. Après le déploiement, vérifie en ligne

- [ ] Barre haute sur ORDINATEUR : nom centré, menu à gauche, recherche +
      thème + « + » + avatar au bord DROIT ;
- [ ] Une carte de post : de l'air entre le nom et le texte, et les actions
      étalées sur toute la largeur ;
- [ ] « ... » → Supprimer sur un de tes posts → il disparaît SANS changer de
      page ;
- [ ] « ... » → Modifier → le modal s'ouvre, reste ouvert, tu restes sur le
      fil après enregistrement ;
- [ ] Un post avec commentaires : réponds à une RÉPONSE → la barre de saisie
      affiche le bon pseudo, et la réponse publiée porte « ↳ en réponse à
      @le-bon-pseudo » ;
- [ ] /inscription : champ « Confirmer le mot de passe » + boutons œil ;
- [ ] /connexion : bouton œil sur le mot de passe.

---

## 4. Et après ?

L'exo 10 (onglet « Aimés ») — tout est prêt dans ta version locale :
`EXERCICES-PRATIQUE.md` → Niveau 3. Quand tu l'auras fait, ton local et la
version en ligne seront jumeaux. Ensuite, les exos 11 (listes abonnés /
abonnements) et 12 (pagination « Afficher plus ») sont les suites logiques.

*Historique complet : `CHANGELOG.md` (v2.0 → v2.12).*
