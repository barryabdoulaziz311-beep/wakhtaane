# 🧑‍💻 Exercices de pratique — Wakhtâane

> **Pour qui ?** Toi, qui viens de finir la page profil et qui veux pratiquer sur
> des tâches **simples et autonomes** : des pages basiques, du `useState`, un peu
> de mise en page. Les systèmes lourds (likes, commentaires, reposts, abonnements)
> sont déjà implémentés — ils te servent de **code de lecture**, pas d'exercice.
>
> **Comment travailler ?** Chaque exercice tient en 1 à 3 fichiers. Si tu bloques
> plus de 30 minutes sur un exercice : passe au suivant, reviens plus tard.
> Aucun n'est bloquant pour les autres.
>
> 📌 **Lecture recommandée avant de commencer** (10 minutes) :
> `src/components/posts/menu-repost.tsx` — le menu « Reposter / Citer » fini,
> dans le style de commentaire du reste du projet. C'est ton nouveau « code
> de référence » après la page profil.

---

## Niveau 1 — Pages statiques (aucune donnée, aucune logique)

### Exo 1 — La page « À propos » (`/a-propos`)
- **Fichiers** : créer `src/app/a-propos/page.tsx`
- **Objectif** : une page publique (pas de connexion requise — vérifie `src/proxy.ts`
  pour comprendre quelles routes sont protégées), avec : un titre, 2-3 paragraphes
  sur Wakhtâane, et un lien vers `/inscription`.
- **Modèle à imiter** : le style de la page `/connexion` (`src/app/connexion/page.tsx`)
  mais SANS formulaire — juste du texte mis en page (Tailwind).
- **Comment tester** : `http://localhost:3000/a-propos` doit s'afficher, même
  déconnecté.
- **Piège classique** : oublier `export default` en bas du composant page.

### Exo 2 — La page 404 personnalisée (`not-found.tsx`)
- **Fichiers** : créer `src/app/not-found.tsx`
- **Objectif** : remplacer la 404 générique de Next.js par une page aux couleurs
  de l'app : logo, message « Cette page n'existe pas (ou plus) », et un bouton
  « Retour au fil » (composant `Button` de shadcn, avec `Link` vers `/`).
- **Modèle** : le bloc « Aucun commentaire » de `zone-commentaires.tsx`
  (icône dans un cercle + titre + sous-titre) — recopie ce pattern.
- **Comment tester** : ouvre `http://localhost:3000/post/nimporte-quoi`.

### Exo 3 — Le pied de page (composant réutilisable)
- **Fichiers** : créer `src/components/layout/pied-de-page.tsx`
- **Objectif** : un footer discret (liens « À propos », « Wakhtâane © 2026 »),
  puis intègre-le en bas de la page `/a-propos` (exo 1) et du feed
  (`layout-feed.tsx`).
- **Point intéressant** : c'est ton premier composant PARTAGÉ par deux pages.

### Exo 4 — La page « Explorer / Tendances » (`/explorer`)
- **Fichiers** : créer `src/app/explorer/page.tsx`
- **Objectif** : une page protégée (comme le feed — regarde comment `page.tsx`
  appelle `obtenirUtilisateurCourant()` et fait `redirect("/connexion")`), qui
  affiche 5-6 cartes « sujet tendance » écrites EN DUR dans un tableau :
  `const tendances = [{ titre: "#Dakar", nbPosts: 128 }, ...]`.
  Pour chaque carte : titre, nombre de posts, icône `TrendingUp` (lucide).
- **Bonus design** : une carte « Qui suivre » avec 2-3 utilisateurs fictifs.

---

## Niveau 2 — Un peu de logique client (`useState`)

### Exo 5 — « Copier le lien du post » (le TODO t'attend déjà !)
- **Fichiers** : modifier `src/components/posts/menu-options-post.tsx`
- **Objectif** : le menu « ... » d'un post contient déjà un item « Copier le lien »
  avec un toast placeholder. Remplace-le par le vrai code :
  `navigator.clipboard.writeText(window.location.origin + "/post/" + post.id)`
  puis `toast.success("Lien copié !")`.
- **C'est l'exercice le plus court de la liste** — parfait échauffement.
  Lis les commentaires TODO dans le fichier, ils expliquent tout.

### Exo 6 — La page « Notifications » (`/notifications`)
- **Fichiers** : créer `src/app/notifications/page.tsx` + (optionnel)
  `src/components/notifications/element-notification.tsx`
- **Objectif** : liste de notifications FICTIVES (tableau en dur : « X a aimé
  ton post », « X t'a répondu »...), avec 2 onglets « Tout / Mentions » pour
  FILTRER la liste. Un clic d'onglet change le filtre → c'est un `useState`.
- **Composants prêts à l'emploi** : `Tabs`/`TabsList`/`TabsTrigger` de shadcn
  (`src/components/ui/tabs.tsx`) et le pattern d'en-tête de `ZoneCommentaires`
  (avatar + texte + date relative — tu peux copier la fonction
  `formaterDateRelative`).
- **Bonus** : le point rouge « non lues » (champ `lue: false` dans tes données
  en dur, style bulle).

### Exo 7 — La page « Paramètres » (UI seulement) (`/parametres`)
- **Fichiers** : créer `src/app/parametres/page.tsx`
- **Objectif** : page protégée, avec des onglets « Compte / Apparence /
  Confidentialité ». Contenu 100 % visuel (switches `Switch`, inputs désactivés,
  sections). AUCUNE sauvegarde réelle — c'est un exercice de mise en page.
- **Pourquoi cet exo** : le bouton « Paramètres » de la BarreHaute affiche
  aujourd'hui un toast « à venir ». Branche-le : `router.push("/parametres")`.

### Exo 8 — L'écran de chargement du feed (`loading.tsx`)
- **Fichiers** : créer `src/app/loading.tsx`
- **Objectif** : pendant que le Server Component charge les posts, Next.js
  affiche automatiquement ce fichier. Fais 3-4 skeletons (composant `Skeleton`
  de shadcn) ressemblant à des cartes de post : avatar rond + 2 lignes + barre
  d'actions.
- **Point conceptuel** : c'est un fichier SPÉCIAL de Next.js (comme
  `not-found.tsx`) — aucun import nécessaire, le nom suffit.

### Exo 9 — La colonne de navigation gauche *(idée proposée par toi !)*
- **Fichiers** : créer `src/components/layout/navigation-gauche.tsx`, puis
  modifier `src/components/layout/layout-feed.tsx`
- **Objectif** : aujourd'hui la navigation vit dans le menu hamburger de la
  BarreHaute et la colonne de GAUCHE du feed est libre. Crée une barre de
  navigation verticale à gauche du fil, comme sur X : quelques liens
  (Fil, Explorer, Notifications, Profil, Paramètres) et tout en BAS une carte
  utilisateur — avatar, prénom + nom, @pseudo — qui mène vers
  `/profil/ton-pseudo`.
- **Donnée dispo** : l'utilisateur connecté est déjà passé en prop à
  `LayoutFeed` (regarde comment `Feed` et `BarreHaute` le reçoivent — même
  mécanisme).
- **Responsive** : visible sur desktop (`hidden lg:flex` ou équivalent),
  cachée sur mobile — le hamburger garde son rôle.
- **Bonus** : surligner le lien de la page courante avec `usePathname`
  (`next/navigation`).
- **Synergie** : Explorer (exo 4), Notifications (exo 6) et Paramètres (exo 7)
  n'existent pas encore — ta colonne pointera dessus en attendant, c'est OK
  (404 provisoires). Construis ces pages après, et la nav devient complète.

---

## Niveau 3 — Premières données réelles (lecture BDD)

### Exo 10 — L'onglet « Aimés » du profil
- **Fichiers** : modifier `src/app/profil/[pseudo]/page.tsx` (le chargement)
  et `src/components/profil/contenu-onglet-profil.tsx` (le rendu)
- **Objectif** : l'onglet « ❤ Aimés » du profil affiche un placeholder.
  Charge les posts aimés : `db.like.findMany({ where: { utilisateurId: ... },
  include: { post: { include: INCLUDES_POST } } })` — le helper
  `INCLUDES_POST` + `serialiserPost` existent déjà dans
  `src/lib/serialisation-post.ts` (lis les commentaires de ce fichier, il est
  pédagogique).
- **Astuces** : attention, c'est l'onglet du profil VISITÉ (le pseudo dans
  l'URL), pas celui de l'utilisateur connecté.
- **C'est le passage naturel** : après les pages statiques, vers la vraie data.

### Exo 11 — Les listes « Abonnés / Abonnements » du profil *(API prête !)*
- **Fichiers** : modifier `src/components/profil/bandeau-profil.tsx`
- **Objectif** : les compteurs « 2 Abonnés·s » et « 1 abonnement » du bandeau
  sont déjà `cursor-pointer hover:underline` mais ne font RIEN au clic. Rends-les
  cliquables : un clic ouvre un `Dialog` (shadcn, comme le composeur de citation
  de `menu-repost.tsx`) qui liste les utilisateurs.
- **Donnée dispo** : `GET /api/utilisateurs/[pseudo]/abonnements?liste=abonnes`
  (ou `?liste=abonnements`) renvoie tout : état du suivi, compteurs ET
  `utilisateurs` (avatar, prénom, pseudo, bio…) — fais un `fetch` dans un
  `useEffect` à l'ouverture du Dialog, comme `ZoneCommentaires` charge ses
  commentaires.
- **Rendu** : une ligne par utilisateur : avatar, nom + @pseudo, et un `Link`
  vers `/profil/{pseudo}` (copie l'en-tête compact des commentaires de
  `zone-commentaires.tsx`).
- **Bonus** : bouton « Suivre / Suivi » dans chaque ligne… le hook
  `use-abonnement.ts` existe déjà (regarde comment `bandeau-profil.tsx` l'utilise).

---

## 📚 Pour aller plus loin (quand TU le sentiras)

- **Feed fusionné** : afficher les reposts SANS texte dans le fil
  (« X a repartagé ») — la table `Repost` existe déjà, il faut fusionner
  posts + reposts dans une même liste triée par date.
- **Timeline « Abonnements »** : un fil filtré sur les posts des gens que je
  suis — la table `Abonnement` est pleine (v2.2), il ne reste que la requête
  `where: { auteurId: { in: [ids des gens suivis] } }` et un onglet/switch dans
  le feed.
- **Compteur de vues** : champ `nbVues` dans le modèle `Post`, incrément à
  l'ouverture de `/post/[id]` (le bouton existe déjà dans les cartes).
- **Notifications réelles** : table `Notification`, alimentée par les likes /
  commentaires / reposts. L'exo 6 t'aura préparé l'UI.

---

## ✅ Ce qui est DÉJÀ implémenté (à lire, pas à refaire)

| Système | API | UI | Fichiers clés |
|---|---|---|---|
| Likes | `POST/DELETE /api/posts/[id]/aimer` | cœur rose, optimiste | `use-aimer-post.ts` |
| Commentaires + réponses | `GET/POST /api/posts/[id]/commentaires` | fils indentés, « En réponse à @x » | `zone-commentaires.tsx` |
| Repost sans texte | `POST/DELETE /api/posts/[id]/repartager` | menu, icône verte, optimiste | `use-repartager-post.ts`, `menu-repost.tsx` |
| Repost avec texte (citation) | `POST /api/posts` + `citePostId` | composeur + « carte dans la carte » | `menu-repost.tsx`, `carte-post.tsx` |
| Abonnements ⚡(v2.2) | `POST/DELETE /api/utilisateurs/[pseudo]/abonnements` | bouton Suivre/Suivi, compteurs réels | `use-abonnement.ts`, `bandeau-profil.tsx` |

> ⚡ Chaque endroit modifié par l'assistant porte un marqueur `// ⚡(vX.Y)` —
> ouvre `CHANGELOG.md` à la racine pour la liste complète des versions.

**Règle métier à retenir** (écrite en détail dans `prisma/schema.prisma`) :
- Reposter sans texte → une ligne dans la table `Repost`
- Reposter avec texte → un NOUVEAU post avec `citePostId`
- Répondre à une réponse → la réponse se range sous la RACINE du fil
  (aplatissement à 1 niveau, comme sur X)
