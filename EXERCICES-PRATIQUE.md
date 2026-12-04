# 🧑‍💻 Exercices de pratique — Wakhtâane

> **Pour qui ?** Toi, qui veux pratiquer sur des tâches **simples et
> autonomes** : des pages basiques, du `useState`, un peu de mise en page.
> Les systèmes lourds (likes, commentaires, reposts, abonnements, upload
> d'images) sont déjà implémentés — ils te servent de **code de lecture**,
> pas d'exercice.
>
> **Comment travailler ?** Chaque exercice tient en 1 à 3 fichiers. Si tu
> bloques plus de 30 minutes : passe au suivant, reviens plus tard. Aucun
> n'est bloquant.
>
> 📌 **Lectures recommandées avant de commencer** (10 minutes chacune) :
> - `src/components/posts/fenetre-post.tsx` — le composeur de publication
>   (ton renommage de ComposeurModal, avec le hook partagé d'upload).
> - `src/hooks/use-upload-images.ts` — le hook d'upload partagé par les
>   deux composeurs : LE modèle du « cerveau extrait, UI à côté ».
> - `src/components/posts/modal-edition-post.tsx` ⚡(v2.4) — la fenêtre
>   « Modifier » : regarde comme elle RESSEMBLE à FenetrePost (pré-rempli) —
>   c'est la preuve qu'un bon squelette se réutilise.
> - `src/app/a-propos/page.tsx` — ta page corrigée (v2.3) : chaque bloc
>   de style y est expliqué en commentaire. C'est ton mémo CSS à toi.

---

## ⚙️ Avant tout : qui a le droit de voir quelle page ? (`src/proxy.ts`)

C'est la question de l'exercice 1, alors décortiquons-la UNE fois pour toutes.

`src/proxy.ts` est le **middleware** : une fonction qui s'exécute côté serveur
AVANT chaque page, et qui peut **rediriger** ou **laisser passer**. Il ne lit
pas la BDD (il tourne sur le runtime Edge, trop limité pour Prisma) : il se
contente de regarder si le **cookie JWT existe** — sa validité, c'est le
travail des API routes.

Il applique trois listes :

| Liste | Contenu | Effet |
|---|---|---|
| `ROUTES_PROTEGEES` | `/` (le fil) | Pas connecté → **redirigé vers `/connexion`** (avec `?suivant=/` pour revenir après login) |
| `ROUTES_INVITES` | `/connexion`, `/inscription` | Déjà connecté → **redirigé vers `/`** (pas la peine de se reconnecter) |
| `PREFIXES_PUBLICS` | `/profil/`, `/post/`, `/a-propos` | Laisse passer **tout le monde**, connecté ou non |

**Et une route qui n'est dans aucune liste ?** Elle « tombe au bout » du
middleware et passe aussi — le cas par défaut est l'ouverture. C'est pour ça
que ta page `/a-propos` s'affichait même sans être déclarée... mais depuis
v2.3 elle est écrite explicitement dans `PREFIXES_PUBLICS` : l'intention est
documentée, et le jour où on durcit les règles, elle reste ouverte PARCE QUE
c'est écrit.

**Comment ajouter ta propre page publique ?** Une ligne :

```ts
const PREFIXES_PUBLICS = ["/profil/", "/post/", "/a-propos", "/ta-page"];
```

**Test express du middleware** : déconnecté, ouvre `/` → tu dois finir sur
`/connexion?suivant=%2F`. Connecté, ouvre `/connexion` → retour sur `/`.

---

## Niveau 1 — Pages statiques (aucune donnée, aucune logique)

> 🎯 Dans ce niveau, TOUTES tes pages suivent le même squelette — copie-le
> depuis `src/app/a-propos/page.tsx` (corrigé v2.3) et remplis les sections :

```tsx
// La coquille : min-h-screen (plein écran minimum) + flex-col (empilement)
// + mt-auto sur le footer (colle en bas si contenu court)
<main className="flex min-h-screen flex-col bg-gradient-to-b from-background to-secondary/30">

  {/* L'en-tête sticky : reste collé en haut pendant le scroll */}
  <header className="sticky top-0 z-40 w-full border-b border-border
                    bg-background/80 backdrop-blur">
    <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
      <Logo taille="sm" />
      <BoutonTheme />
    </div>
  </header>

  {/* Le contenu : le « rail central » — largeur bornée + centrage */}
  <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
    {/* ... ton contenu ... */}
  </section>

  <footer className="mt-auto border-t border-border">...</footer>
</main>
```

### Exo 1 — La page « À propos » (`/a-propos`) — ✅ RÉALISÉ, corrigé en v2.3

> Ta version fonctionnait ; elle a été retravaillée dans
> `src/app/a-propos/page.tsx` (v2.3) avec l'en-tête sticky, les couleurs du
> thème, les cartes qui se soulèvent au hover... **Chaque classe CSS y est
> expliquée en commentaire** — lis le fichier, c'est ta correction. Ci-dessous,
> le détail des corrections apportées — Utile pour les exercices suivants.

- **Ce qui a été corrigé chez toi** (et pourquoi) :
  - *en-tête* : ajout de `sticky top-0 z-40 ... backdrop-blur` — il défilait
    avec la page, tu l'avais remarqué toi-même ;
  - *import inutiles* : `useState`, `useRouter`, `useSearchParams`,
    `FormEvent`, `toast`, `FormulaireConnexion` étaient importés mais jamais
    utilisés → supprimés (et surtout : plus aucun `"use client"` nécessaire,
    la page est un pur Server Component → **zéro JS envoyé** au navigateur) ;
  - *couleurs en dur* : `bg-emerald-700` n'est pas le teal de l'app →
    remplacé par les tokens (`bg-primary`, `text-muted-foreground`...) qui
    suivent le mode clair **et** sombre tout seuls ;
  - *images manquantes* : les PNG de `/icones/` n'existent pas dans le
    projet → remplacés par des icônes lucide (déjà utilisées partout) ;
  - *mise en page mobile* : le hero en `flex space-x-10` ne s'empilait pas
    sur téléphone → grille `md:grid-cols-2` (1 colonne mobile, 2 desktop) ;
  - *liens internes* : `<a href>` → `Link` de next/link (préchargement de la
    page au survol, navigation sans rechargement complet) ;
  - *footer* : `mt-auto` pour le coller en bas + icônes sociales en
    `text-muted-foreground` (les anciennes `text-white` étaient invisibles
    en mode clair !) + © mis à 2026.
- **Ce que tu peux ajouter concrètement maintenant** :
  - une section « L'équipe » (3 cartes avec initiales colorées — copie le
    pattern des cartes, remplace l'icône par un `AvatarFallback`) ;
  - une section FAQ : 2-3 `<details>`/`<summary>` natifs stylés (aucun état,
    l'HTML fait tout) ;
  - un lien « Contact » vers `/connexion` avec le mot « équipe » dans le texte.
- **Comment tester** : `http://localhost:3000/a-propos` connecté ET
  déconnecté (le middleware laisse passer — voir la section proxy ci-dessus).

### Exo 2 — La page 404 personnalisée (`not-found.tsx`)

- **Fichiers** : créer `src/app/not-found.tsx`
- **Objectif** : remplacer la 404 générique de Next.js par une page aux
  couleurs de l'app.
- **Modèle à imiter** : le bloc « Aucun commentaire » de
  `src/components/posts/zone-commentaires.tsx` — icône dans un cercle +
  titre + sous-titre. Recopie ce pattern.
- **Ce que tu peux ajouter concrètement** :
  ```tsx
  // Le squelette (chaque ligne a sa raison d'être — cf. a-propos) :
  <main className="flex min-h-screen flex-col items-center justify-center px-4">
    {/* cercle teal pâle + grande icône (SearchX ou Compass de lucide) */}
    <div className="mb-6 flex h-20 w-20 items-center justify-center
                    rounded-full bg-primary/10 text-primary">
      <SearchX className="h-9 w-9" />
    </div>
    <h1 className="text-2xl font-bold">Cette page n'existe pas (ou plus)</h1>
    <p className="mt-2 text-muted-foreground">
      Le lien est peut-être cassé, ou la publication a été supprimée.
    </p>
    <Button asChild className="mt-8 rounded-full px-8">
      <Link href="/">Retour au fil</Link>
    </Button>
  </main>
  ```
  - **Bonus** : un lien secondaire « Voir le profil d'un membre » vers
    `/profil/awa` (utilisateur du seed), et une icône `Home` dans le bouton.
- **Comment tester** : `http://localhost:3000/post/nimporte-quoi`.
- **Piège classique** : c'est un fichier SPÉCIAL de Next.js — aucun
  `export default` nommé, la signature est imposée ; et PAS de "use client".

### Exo 3 — Le pied de page (composant réutilisable)

- **Fichiers** : créer `src/components/layout/pied-de-page.tsx`, puis
  l'intégrer en bas de `/a-propos` et du feed (`layout-feed.tsx`).
- **Objectif** : un footer discret (liens « À propos », « Wakhtâane © 2026 »).
- **Point intéressant** : ton premier composant PARTAGÉ par deux pages.
- **Ce que tu peux ajouter concrètement** :
  - Props : `{ className?: string }` — chaque page ajuste ses marges sans
    dupliquer le composant ;
  - Contenu : `<Link href="/a-propos">À propos</Link>`, le © à droite, les
    icônes sociales au milieu (copie les trois mini-composants SVG de
    `a-propos/page.tsx` — ou mieux : extrais-les dans
    `src/components/layout/icones-reseaux.tsx` pour que les DEUX fichiers
    les partagent — même logique que useUploadImages partagé par les deux
    composeurs !) ;
  - `text-sm text-muted-foreground` partout : un footer se fait discret.
- **Comment tester** : le footer apparaît identique sur les deux pages, et
  le lien fonctionne.
- **Piège classique** : oublie pas `mt-auto` sur le composant dans les pages
  en `flex flex-col` (sinon il remonte sous le contenu).

### Exo 4 — La page « Explorer / Tendances » (`/explorer`)

- **Fichiers** : créer `src/app/explorer/page.tsx`
- **Objectif** : une page protégée (comme le feed — regarde comment
  `src/app/page.tsx` appelle `obtenirUtilisateurCourant()` puis fait
  `redirect("/connexion")`), qui affiche des cartes « sujet tendance »
  écrites EN DUR dans un tableau.
- **Ce que tu peux ajouter concrètement** :
  ```tsx
  const TENDANCES = [
    { sujet: "#Dakar",        nbPosts: 128 },
    { sujet: "#Teranga",      nbPosts: 96 },
    { sujet: "#Wolof",        nbPosts: 74 },
    { sujet: "#CaféTouba",    nbPosts: 53 },
    { sujet: "#Musique",      nbPosts: 41 },
    { sujet: "#Étude",        nbPosts: 28 },
  ] as const;
  ```
  - chaque carte : `bg-card border rounded-2xl p-4` + `TrendingUp` (lucide)
    dans une pastille `bg-primary/10 text-primary` + `sujet` en gras +
    `nbPosts` en `text-muted-foreground` ;
  - l'en-tête de page : « Explorer » + `hashtag`-icône — recopie l'en-tête
    sticky de `/a-propos` ;
  - grille responsive : `grid gap-4 sm:grid-cols-2 lg:grid-cols-3`.
- **Bonus design** : une carte « Qui suivre » avec 2-3 utilisateurs fictifs
  (avatar initiales + nom + bouton « Suivre » décoratif).
- **Comment tester** : déconnecté → redirection vers `/connexion` ; connecté
  → les 6 cartes s'affichent.
- **Piège classique** : la page est PROTÉGÉE donc elle n'a PAS besoin
  d'être dans `PREFIXES_PUBLICS` du middleware — la protection se fait DANS
  le composant page avec `redirect`, comme le feed.

---

## Niveau 2 — Un peu de logique client (`useState`)

### Exo 5 — « Copier le lien du post » — ✅ RÉALISÉ PAR TOI (validé v2.4)

> Bravo — ta version de `copierLienPost()` dans `menu-options-post.tsx`
> est EXACTEMENT ce qu'il fallait (clipboard + origin + toast, avec le
> try/catch). Elle est intégralement conservée dans la version fusionnée,
> et ton « Signaler » en toast gracieux (plutôt qu'un appel à une API
> inexistante) était la BONNE approche — gardée aussi.
>
> Garde les explications ci-dessous comme fiche de révision des 3 notions.

- **Fichiers (à titre de révision)** : `src/components/posts/menu-options-post.tsx`
- **Objectif (accompli)** : remplacer le toast placeholder par le vrai code
  `navigator.clipboard.writeText(window.location.origin + "/post/" + post.id)`
  puis `toast.success(...)` — c'est ta `copierLienPost()`, telle quelle.
- **C'est l'exercice le plus court de la liste** — et tu l'as bouclé. Les
  commentaires explicatifs restent ci-dessous pour révision.
- **Les 3 notions à comprendre (pour ne pas recopier aveuglément)** :
  - `navigator.clipboard.writeText(texte)` — l'API presse-papiers du
    navigateur. `navigator` représente le NAVIGATEUR (comme `window`
    représente l'onglet). Elle renvoie une **Promise** → donc `await`, dans
    une fonction `async`, dans un `try/catch` : elle PEUT échouer
    (navigateur ancien, page servie en HTTP sans `s`, permission refusée).
  - `window.location.origin` — « d'où vient la page affichée » :
    `http://localhost:3000` en dev, `https://ton-site.netlify.app` en prod.
    C'est POUR ÇA qu'on ne l'écrit pas en dur : le lien copié pointerait
    vers le mauvais environnement.
  - `"/post/" + post.id` — le chemin de la page détail, exactement la même
    route que `src/app/post/[id]/page.tsx` (celle que la carte ouvre au
    clic). Le `post` est déjà dans le scope du composant : `post.id` est
    disponible.
- **La fonction complète, ligne par ligne** — à écrire dans
  `menu-options-post.tsx`, juste au-dessus de `supprimerPost`, puis à
  brancher sur l'item du menu en remplaçant le placeholder :
  `onClick={() => copierLien()}` :
  ```tsx
  async function copierLien() {
    try {
      // 1. Construire le lien COMPLET : domaine actuel + chemin du post
      const lien = window.location.origin + "/post/" + post.id;
      // 2. L'écrire dans le presse-papiers (asynchrone → await)
      await navigator.clipboard.writeText(lien);
      // 3. Confirmer à l'utilisateur
      toast.success("Lien copié !");
    } catch {
      // Le clipboard a refusé (HTTP simple, navigateur ancien, permission)
      toast.error("Impossible de copier le lien");
    }
  }
  ```
- **Ce que tu peux ajouter concrètement** :
  - une icône `Link2` (lucide) sur l'item de menu ;
  - **Bonus** : dans le menu des notifications toast (sonner), un bouton
    d'action « Ouvrir » qui fait `router.push("/post/" + post.id)`.
- **Comment tester** : copie le lien, colle-le dans un onglet incognito →
  le post s'ouvre (page publique, elle est dans `PREFIXES_PUBLICS` du
  proxy — voir la section en haut de ce fichier).

### Exo 6 — La page « Notifications » (`/notifications`) — ✅ RÉSOLU en v2.13

> ⚡(v2.13) — cette page existe désormais POUR DE VRAI : cloche à badge dans
> la barre haute + page `/notifications` avec 5 types de notifications
> (like, commentaire, repost, citation, abonnement), stockées en base.
> L'énoncé historique est conservé ci-dessous : il reste un BON exercice de
> lecture si tu veux comprendre comment la page est construite — mais ne le
> refais pas, ouvre `src/components/notifications/liste-notifications.tsx`.

- **Fichiers** : créer `src/app/notifications/page.tsx` + (optionnel)
  `src/components/notifications/element-notification.tsx`
- **Objectif** : liste de notifications FICTIVES (tableau en dur), avec 2
  onglets « Tout / Mentions » pour FILTRER la liste. Un clic d'onglet change
  le filtre → c'est un `useState`.
- **Composants prêts à l'emploi** : `Tabs`/`TabsList`/`TabsTrigger` de
  shadcn (`src/components/ui/tabs.tsx`) et le pattern d'en-tête de
  `ZoneCommentaires` (avatar + texte + date relative — copie la fonction
  `formaterDateRelative`).
- **Ce que tu peux ajouter concrètement** :
  ```tsx
  type TypeNotif = "like" | "repost" | "commentaire" | "mention";
  const NOTIFICATIONS = [
    { id: 1, type: "like",        pseudo: "awa",     texte: "a aimé ta publication",     date: "2026-11-20T10:00:00Z", lue: false },
    { id: 2, type: "commentaire", pseudo: "moussa", texte: "t'a répondu : « Yopp na... »", date: "2026-11-19T18:30:00Z", lue: false },
    { id: 3, type: "mention",     pseudo: "khadija", texte: "t'a mentionné dans un post", date: "2026-11-18T09:12:00Z", lue: true },
    { id: 4, type: "repost",      pseudo: "awa",     texte: "a repartagé ta publication", date: "2026-11-17T22:05:00Z", lue: true },
  ] as const;
  // Le filtre (TON useState, le cœur de l'exo) :
  const [filtre, setFiltre] = useState<"tout" | "mentions">("tout");
  const visibles = filtre === "tout"
    ? NOTIFICATIONS
    : NOTIFICATIONS.filter((n) => n.type === "mention");
  ```
  - icône par type : `Heart` (rose), `Repeat2` (vert), `MessageCircle`
    (bleu), `AtSign` (ambre) — comme les actions réelles des cartes ;
  - chaque ligne : avatar initiales + pseudo en `font-medium` + texte +
    date relative à droite en `text-xs text-muted-foreground`.
- **Bonus** : le point rouge « non lues » (`lue: false` → petite bulle
  `h-2 w-2 rounded-full bg-primary` en début de ligne, style inbox).
- **Comment tester** : l'onglet change le nombre de lignes affichées.

### Exo 7 — La page « Paramètres » (UI seulement) (`/parametres`)

- **Fichiers** : créer `src/app/parametres/page.tsx`
- **Objectif** : page protégée, onglets « Compte / Apparence /
  Confidentialité ». Contenu 100 % visuel. AUCUNE sauvegarde réelle —
  c'est un exercice de mise en page.
- **Pourquoi cet exo** : le bouton « Paramètres » de la BarreHaute affiche
  aujourd'hui un toast « à venir ». Branche-le : `router.push("/parametres")`.
- **Ce que tu peux ajouter concrètement** :
  - Compte : lignes « label à gauche + valeur/input DÉSACTIVÉ à droite »
    (`readOnly` sur des `Input` — l'email, le pseudo) + un bouton
    « Modifier » décoratif ;
  - Apparence : le vrai `BoutonTheme` du projet en démonstration + un
    `Switch` « mode sombre automatique » désactivé ;
  - Confidentialité : trois `Switch` (« Profil privé », « Autoriser les
    mentions », « Notifications email ») ;
  - une `Card` shadcn par section (`CardHeader`/`CardTitle`/`CardContent`)
    — regarde `src/components/ui/card.tsx`, c'est fait pour ça.
- **Comment tester** : les onglets switchent, les switches cliquent —
  rien ne se sauvegarde et c'est NORMAL.

### Exo 8 — L'écran de chargement du feed (`loading.tsx`)

- **Fichiers** : créer `src/app/loading.tsx`
- **Objectif** : pendant que le Server Component charge les posts, Next.js
  affiche automatiquement ce fichier. Fais 3-4 skeletons ressemblant à des
  cartes de post : avatar rond + 2 lignes + barre d'actions.
- **Ce que tu peux ajouter concrètement** :
  ```tsx
  import { Skeleton } from "@/components/ui/skeleton";

  export default function ChargementFeed() {
    return (
      <div className="p-4 space-y-6">
        {[1, 2, 3, 4].map((n) => (      // 4 squelettes identiques
          <div key={n} className="flex gap-3">
            <Skeleton className="h-11 w-11 rounded-full shrink-0" />   {/* avatar */}
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-32" />                       {/* nom */}
              <Skeleton className="h-4 w-full" />                      {/* ligne 1 */}
              <Skeleton className="h-4 w-3/4" />                       {/* ligne 2 */}
              <div className="flex gap-8 pt-2">                        {/* actions */}
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  ```
- **Point conceptuel** : c'est un fichier SPÉCIAL de Next.js (comme
  `not-found.tsx`) — aucun import nécessaire, le nom suffit. La page
  SWAPPE automatiquement dès que la vraie data arrive.
- **Comment tester** : ralentis le feed pour voir le squelette (Network
  throttle « Slow 3G » dans les DevTools, ou ajoute temporairement
  `await new Promise(r => setTimeout(r, 2000))` dans `page.tsx`).

### Exo 9 — La colonne de navigation gauche de la page d'actualité *(idée proposée par toi !)*

> 🛠 v2.8 — PRÉCISION DE TA PART : la « zone gauche vide / la barre gauche »
> dont tu parlais, c'est celle de la PAGE D'ACTUALITÉ (le feed) — c'est donc
> BIEN cet exercice-là que tu visais, pas celui de la page profil (devenu
> une simple variante : exo 13).

- **Fichiers** : créer `src/components/layout/navigation-gauche.tsx`, puis
  modifier `src/components/layout/layout-feed.tsx`
- **Objectif** : aujourd'hui la navigation vit dans le menu hamburger de la
  BarreHaute et la colonne de GAUCHE du feed est libre. Crée une barre de
  navigation verticale à gauche du fil, comme sur X : quelques liens (Fil,
  Explorer, Notifications, Profil, Paramètres) et tout en BAS une carte
  utilisateur — avatar, prénom + nom, @pseudo — qui mène vers
  `/profil/ton-pseudo`.
- **L'intégration, le cœur de l'exo** — dans `layout-feed.tsx`, ta barre
  se place AVANT le `<main>`, dans le même `div flex` (⚠️ PAS dedans —
  elle volerait la place du feed) :
  ```tsx
  <div className="mx-auto max-w-5xl flex">
    <BarreNavigationGauche utilisateur={utilisateur} />  {/* ← TA barre */}
    <main className="flex-1 min-w-0 border-x border-border min-h-screen">
      …
    </main>
    <BarreLaterale onOuvrirModal={…} />  {/* la colonne droite existante */}
  </div>
  ```
  Le `main` garde `flex-1 min-w-0` : ta barre `w-52 shrink-0` (la même
  largeur que la colonne droite) prend sa place, le feed prend le reste.
- **Déconnexion** : les 10 lignes existent déjà (`gererDeconnexion` dans
  `barre-haute.tsx`) — `POST /api/auth/deconnexion` puis
  `router.push("/connexion")`. Copie-les dans ta carte utilisateur.
- **Donnée dispo** : l'utilisateur connecté est déjà passé en prop à
  `LayoutFeed` (regarde comment `Feed` et `BarreHaute` le reçoivent — même
  mécanisme).
- **Responsive** : visible sur desktop (`hidden lg:flex` ou équivalent),
  cachée sur mobile — le hamburger garde son rôle.
- **Ce que tu peux ajouter concrètement** :
  - chaque lien : `Button variant="ghost"` + icône lucide (`Home`,
    `Compass`, `Bell`, `User`, `Settings`) + libellé, boutons pleine largeur
    `w-full justify-start` ;
  - la carte utilisateur du bas : `Avatar` + `initiales` sur la couleur de
    l'utilisateur (copie BarreHaute) + `Link` vers `/profil/` + pseudo ;
  - séparateur `Separator` shadcn au-dessus de la carte utilisateur.
- **Bonus** : surligner le lien de la page courante avec `usePathname`
  (`next/navigation`) :
  ```tsx
  const chemin = usePathname();
  // className={chemin === "/" ? "bg-secondary text-secondary-foreground" : ""}
  ```
- **Synergie** : Explorer (exo 4), Notifications (exo 6) et Paramètres (exo 7)
  n'existent pas encore — ta colonne pointera dessus en attendant, c'est OK
  (404 provisoires, la 404 de l'exo 2 en plus !). Construis ces pages après,
  et la nav devient complète.

### Exo 12 — « Afficher plus » dans le feed (la pagination) — adapté à la v2.4

- **Fichiers** : modifier `src/components/posts/feed.tsx` (rien d'autre !
  Aucune route à créer, aucun composant séparé à créer).
- **Objectif** : le fil charge les 20 premiers éléments ; s'il y en a plus
  (`total` > 20), le reste est invisible. Ajoute un bouton « Afficher plus »
  en bas de la liste qui charge la page suivante et l'AJOUTE aux éléments
  déjà affichés.
- **Zéro backend** : `GET /api/posts?page=2&limite=20&filtre=tout` existe
  déjà et marche (regarde `changerOnglet()` dans `feed.tsx`, c'est le même
  appel avec un paramètre en plus) — tout l'exercice est côté client.
- **Les 3 idées à avoir en tête AVANT de coder** (elles corrigent les
  intuitions trompeuses) :
  1. **On ne vide PAS le feed.** « Actualiser » REMPLACE les posts (page 1
     fraîche) ; « Afficher plus » ACCUMULE (les nouveaux vont À LA FIN).
     Deux besoins, deux lignes différentes :
     ```tsx
     setPosts(donnees.donnees.posts);                  // REMPLACER
     setPosts((ancien) => [...ancien, ...nouveaux]);  // AJOUTER À LA FIN
     // Comparer avec gererPostCree : [...nouveauPost, ...ancien]
     // → l'inverse, car un post fraîchement publié va EN HAUT du fil
     ```
  2. **Un composant client ne touche JAMAIS la BDD.** La chaîne réelle :
     `Feed` (navigateur) → `fetch("/api/posts?page=2")` → route API →
     Prisma → SQLite. Ton code s'arrête au fetch — c'est l'API qui
     interroge la BDD.
  3. **La page 1 est déjà à l'écran** (chargée par le serveur) → « Afficher
     plus » commence à la page 2. D'où l'état `page` initialisé à 1.
- **Squelette à trous** (copie-le dans `feed.tsx`, complète les 2 TODO) :
  ```tsx
  // 1. Nouveaux états : où en est-on ? (1 = déjà chargée par le serveur)
  const [page, setPage] = useState(1);
  const [chargementSuite, setChargementSuite] = useState(false);

  async function afficherPlus() {
    setChargementSuite(true);
    try {
      // 2. Demander la page SUIVANTE — même limite (20) et même FILTRE que
      //    l'affichage actuel (l'état `onglet` !) — que le serveur !
      const reponse = await fetch(
        `/api/posts?page=${page + 1}&limite=20&filtre=${onglet}`,
        { credentials: "include" }
      );
      const donnees = await reponse.json();
      if (!donnees.ok) throw new Error();

      const nouveaux = donnees.donnees.elements; // ⚠️ v2.4 : ELEMENTS (posts + reposts), plus « posts »

      // TODO (a) : AJOUTER `nouveaux` À LA FIN de l'état `elements`
      //           (pattern [...ancien, ...nouveaux] — voir idée n°1)

      // TODO (b) : mettre à jour `page`
    } catch {
      toast.error("Erreur réseau");
    } finally {
      setChargementSuite(false);
    }
  }
  ```
  Et dans le JSX, à l'endroit marqué par le commentaire 🎯 EXERCICE (juste
  AU-DESSUS du bloc « X éléments au total ») :
  ```tsx
  {/* Le bouton n'apparaît que s'il RESTE des éléments à charger :
      on en affiche `elements.length`, il y en a `total` en tout */}
  {elements.length < total && (
    <div className="py-4 text-center">
      <Button variant="outline" className="rounded-full px-8"
              onClick={afficherPlus} disabled={chargementSuite}>
        {chargementSuite ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          "Afficher plus"
        )}
      </Button>
    </div>
  )}
  ```
- **Pièges classiques** (les 4 qui mordent, sinon) :
  1. **`limite` incohérente** : le serveur affiche 20 éléments, puis ton fetch
     demande `limite=10` → ta « page 2 » de 10 commence au 11ᵉ élément,
     DÉJÀ affiché → DOUBLONS. Toujours 20 des deux côtés.
  2. **`page` désynchronisée après un changement d'onglet** : chargé 3 pages
     sur « Pour toi », puis tu cliques « Abonnements » → la liste est
     REMPLACÉE par sa page 1. Si `page` reste à 3, ton clic suivant charge
     la page 4 des Abonnements et SAUTE des éléments. Remets `setPage(1)`
     dans `changerOnglet()` ET dans le `useEffect` de synchro des props.
  3. **N'oublie pas `filtre=${onglet}` dans le fetch** : sans lui, « Afficher
     plus » sur l'onglet Abonnements chargerait la suite du fil GLOBAL.
  4. **Les nouveaux posts publiés pendant la visite** : si quelqu'un publie
     pendant que tu parcours la page 3, les éléments « glissent » d'une
     page → un doublon peut apparaître au clic suivant. Pas grave pour
     l'exo (X a le même souci) — « Actualiser » remet tout d'aplomb.
- **Comment tester** : le seed a moins de 20 éléments → le bouton
  n'apparaîtra PAS. Deux options : publier des posts en plus (réel, mais
  long)... ou baisser TEMPORAIREMENT `limite: 20` → `limite: 3` dans
  `page.tsx` (le `chargerElementsFil`) et `limite=3` dans tes fetch → le
  bouton apparaît dès 4 éléments, tu verras tout marcher vite (reposts
  compris !). Remets 20 après le test.
- **Pour aller plus loin** : le pattern `[...ancien, ...nouveaux]` + un état
  « page », c'est EXACTEMENT la base du scroll infini (au lieu d'un clic,
  un `IntersectionObserver` déclenche `afficherPlus` quand on approche du
  bas). On garde ça pour plus tard.

---

## Niveau 3 — Premières données réelles (lecture BDD)

### Exo 10 — L'onglet « Aimés » du profil — ✅ VALIDÉ en v2.13

> 🛠 v2.9 — cet onglet est **IMPLÉMENTÉ dans la version EN LIGNE**.
> ✅ v2.13 — **TA tentative est validée** : elle était bonne à ~90 % (requête
> serveur et drapeaux exacts). Les deux bugs d'affichage restants — un
> `return` inatteignable (celui qui rendait l'onglet vide) et le
> `if (ongletActif === "aimes")` manquant — sont expliqués pas à pas dans
> `LISEZ-MOI-V2.13.md` §1. La solution est désormais intégrée AUSSI dans ta
> version locale : exo clos. La leçon à garder : dans une cascade de
> `if → return`, chaque `return` est une porte de sortie — vérifie que le
> chemin « liste » a bien la sienne.

- **Fichiers** : modifier `src/app/profil/[pseudo]/page.tsx` (le chargement)
  et `src/components/profil/contenu-onglet-profil.tsx` (le rendu)
- **Objectif** : l'onglet « ❤ Aimés » du profil affiche un placeholder.
  Charge les posts aimés : `db.like.findMany({ where: { utilisateurId: ... },
  include: { post: { include: INCLUDES_POST } } })` — le helper
  `INCLUDES_POST` + `serialiserPost` existent déjà dans
  `src/lib/serialisation-post.ts` (lis les commentaires de ce fichier, il est
  pédagogique).
- **Astuces** : attention, c'est l'onglet du profil VISITÉ (le pseudo dans
  l'URL), pas celui de l'utilisateur connecté. Et pense à l'ordre : les
  `Like` du schéma n'ont pas de date → si l'ordre par `orderBy` te pose
  problème, trie en JavaScript après le chargement
  (`[...].sort((a, b) => b.post.createdAt.localeCompare(a.post.createdAt))`).
- **C'est le passage naturel** : après les pages statiques, vers la vraie data.

### Exo 11 — Les listes « Abonnés / Abonnements » du profil — ✅ RÉSOLU en v2.13

> ⚡(v2.13) — RÉSOLU : les compteurs du bandeau sont devenus des LIENS vers
> les pages `/profil/[pseudo]/abonnes` et `/profil/[pseudo]/abonnements`, et
> le composant `liste-utilisateurs.tsx` fait le fetch → affichage. L'énoncé
> historique est conservé ci-dessous — et le code livré en est la solution :
> lis-le, c'est le MODÈLE à recopier pour l'exo 14 (même pattern : une API,
> un fetch, une liste).

- **Fichiers** : modifier `src/components/profil/bandeau-profil.tsx`
- **Objectif** : les compteurs « 2 Abonné·s » et « 1 abonnement » du bandeau
  sont déjà `cursor-pointer hover:underline` mais ne font RIEN au clic.
  Rends-les cliquables : un clic ouvre un `Dialog` (shadcn, comme le composeur
  de citation de `menu-repost.tsx`) qui liste les utilisateurs.
- **Donnée dispo** : `GET /api/utilisateurs/[pseudo]/abonnements?liste=abonnes`
  (ou `?liste=abonnements`) renvoie tout : état du suivi, compteurs ET
  `utilisateurs` (avatar, prénom, pseudo, bio…) — fais un `fetch` dans un
  `useEffect` à l'ouverture du Dialog, comme `ZoneCommentaires` charge ses
  commentaires.
- **Ce que tu peux ajouter concrètement** :
  - une ligne par utilisateur : avatar, nom + @pseudo, et un `Link` vers
    `/profil/{pseudo}` (copie l'en-tête compact des commentaires) ;
  - petit `Loader2` qui tourne pendant le fetch (pattern déjà partout) ;
  - si la liste est vide : icône `Users` + « Aucun abonné pour l'instant »
    (pattern du bloc vide de l'exo 2).
- **Bonus** : bouton « Suivre / Suivi » dans chaque ligne… le hook
  `use-abonnement.ts` existe déjà (regarde comment `bandeau-profil.tsx`
  l'utilise).

### Exo 13 — VARIANTE : la colonne gauche de la page profil *(le gouffre du profil)*

> 🛠 v2.8 — tu as précisé que la « barre gauche » que tu voulais était
> celle de la PAGE D'ACTUALITÉ → c'est l'exo 9, au-dessus. Cet exo devient
> une VARIANTE : la page profil a le même genre de vide, la technique est
> la même — seul le terrain de jeu change.

- **Fichiers** : créer `src/components/profil/colonne-gauche-profil.tsx`,
  puis modifier `src/app/profil/[pseudo]/page.tsx` (la mise en page)
- **Le constat** (mesures réelles, fenêtre 1440 px) : la page profil n'a
  QU'UNE colonne de 672 px centrée (`max-w-2xl`) → **384 px complètement
  vides à gauche ET à droite**. Contrairement au feed, aucune colonne ne
  les occupe.
- **Objectif** : une colonne d'information à GAUCHE du profil, façon X :
  une carte « identité » (avatar, prénom + nom, @pseudo, bio, « Membre
  depuis… ») et les compteurs (posts / abonnés / abonnements / vues) — le
  tout **collant** (elle reste visible quand on scrolle les posts).
- **Zéro fetch** : la page a DÉJÀ tout chargé ! La prop `profil`
  (`ProfilPublic`, voir `src/types/index.ts`) contient `utilisateur`
  (avatar, initiales, couleur, prénoms, nom, pseudo, bio, `createdAt`) et
  `compteurs` (nbPosts, nbAbonnes, nbAbonnements, nbVues). Ton composant
  reçoit `profil` en prop et affiche — c'est tout.
- **⚠️ Piège n°1** : il y a **DEUX blocs `return`** dans `page.tsx` (le
  visiteur non connecté ET l'utilisateur connecté). Modifie les DEUX —
  sinon le gouffre revient selon qu'on est connecté ou pas.
- **⚠️ Piège n°2** : la colonne se place DANS le `div` englobant, À CÔTÉ
  du `<main>` (même pattern que l'exo 9) — jamais à l'intérieur du
  `<main>`, qui garde `flex-1 min-w-0`.
- **Responsive** : `hidden lg:block` sur la colonne (invisible sous
  1024 px — le mobile garde UNE colonne, la carte identité est déjà dans
  le bandeau).
- **Ce que tu peux ajouter concrètement** :
  - la carte : `Card` shadcn (`p-4`, `gap-4`) ou div `border rounded-xl` ;
  - l'avatar : composant `Avatar` + `AvatarFallback` avec `initiales` et
    `backgroundColor: couleur` — copie les 6 lignes de
    `bandeau-profil.tsx` ;
  - « Membre depuis » : `new Date(profil.utilisateur.createdAt).toLocaleDateString("fr-FR", { month: "long", year: "numeric" })` ;
  - les compteurs : `X publications / X abonné·s / X abonnements / X vues`
    (les 4 existent désormais dans `compteurs`),
    `cursor-pointer hover:underline` (et si tu as fait l'exo 11, chaque
    clic ouvre tes Dialogs !) ;
  - l'effet collant : `sticky top-20` (20 ≈ hauteur de la BarreHaute) sur
    la carte, dans une colonne `self-start` — sinon le sticky s'étire sur
    toute la hauteur et ne bouge pas.
- **Bonus (le plus formateur)** : la colonne DROITE est vide aussi. Envie
  d'y recopier la `BarreLaterale` du feed ? Impossible telle quelle : elle
  exige une prop `onOuvrirModal` (une FONCTION), et on n'a pas le droit de
  passer une fonction depuis un Server Component (la page) vers un Client
  Component (la barre) — il faudrait un petit wrapper `"use client"` comme
  `LayoutFeed`. Si tu résous ça proprement, tu as compris Next.js.
- **Test express** : fenêtre étroite → une colonne ; fenêtre ≥ 1024 px →
  deux colonnes, plus aucun gouffre ; scrolle → la carte reste visible.

---

### Exo 14 — Le modal « Qui a aimé ? » (`Aimé par`) — ⚡ NOUVEAU v2.13, À TOI

> Le terrain est PRÊT : sur la page détail d'un post
> (`/post/[id]`), le NOMBRE de likes est déjà un bouton — il ouvre
> `src/components/posts/modal-aimants.tsx`, qui affiche « Exo 14 — à toi de
> jouer ». Il ne manque que DEUX briques, et les deux ont un modèle sous les
> yeux. La solution complète tourne sur la version en ligne — mais fais
> l'exo sans la regarder d'abord, c'est le meilleur entraînement « API +
> fetch » de la série.

- **Fichiers** :
  1. CRÉER `src/app/api/posts/[id]/aimants/route.ts` (la route n'existe pas
     chez toi — c'est voulu) ;
  2. COMPLÉTER `src/components/posts/modal-aimants.tsx` (le fetch + les états).
- **Objectif** : cliquer le nombre de likes → la fenêtre liste les gens qui
  ont aimé le post (avatar + nom + @pseudo + lien vers leur profil).

#### Étape A — D'ABORD : la route API (testable seule)

C'est le squelette de `/aimer` (la route de référence) avec UNE requête
différente. Les morceaux à toi : `db.like.findMany` sur CE post, en
embarquant QUI a aimé :

```ts
// LA requête — le cœur de l'exo (l'inverse exact de l'exo 10 :
// là on partait des likes d'un UTILISATEUR en embarquant les POSTS,
// ici on part des likes d'un POST en embarquant les UTILISATEURS)
const lignes = await db.like.findMany({
  where: { postId: id },
  orderBy: { utilisateur: { pseudo: "asc" } }, // Like n'a pas de date → tri par pseudo
  include: {
    utilisateur: { select: CHAMPS_PUBLICS },   // id, pseudo, prenoms, nom, couleur…
  },
  take: 50,
});
const aimants = lignes.map((l) => /* sérialise l.utilisateur : Date → ISO */);
```

Réponse attendue : `{ ok: true, donnees: { aimants: UtilisateurPublic[] } }`.
**Test sans l'UI** : colle
`http://localhost:3000/api/posts/L-ID-DUN-POST/aimants` dans ton navigateur
(récupère un id via `/api/posts`) — tu dois voir le JSON avec la liste.

#### Étape B — ENSUITE : le fetch dans le modal

Le pattern COMPLETE est démontré dans `liste-utilisateurs.tsx` (les abonnés,
écrit pour toi) et dans le modal de la version EN LIGNE. Dans
`modal-aimants.tsx` :

1. remplace le placeholder `const [aimants, setAimants] = useState…` par les
   TROIS états du pattern : `aimants` / `enCours` / `erreur` ;
2. écris un `charger` en `useCallback` qui fetch
   `/api/posts/${postId}/aimants` (n'oublie pas `credentials: "include"`) ;
3. déclenche-le dans un `useEffect` **quand `ouvert` passe à true** (pas au
   montage : on ne paie la requête que si on ouvre la fenêtre) ;
4. remplace l'état « Exo 14 » par tes trois rendus : chargement / erreur+
   Réessayer / liste (le bloc de rendu de la liste est DÉJÀ écrit plus bas
   dans le fichier).

#### Les 3 pièges (les mêmes que partout)

1. `postId` est une PROP du modal — pas besoin de la chercher ailleurs ;
2. la réponse suit la forme `{ ok, donnees: { aimants } }` — teste
   `donnees.ok` avant de lire `donnees.donnees` ;
3. un like supprimé entre-temps ? La route recalcule TOUT depuis la BDD à
   chaque appel : ta liste est toujours la vérité du moment (c'est pour ça
   qu'on RE-charge à chaque ouverture, pas une seule fois au montage).

#### Tester puis comparer

- [ ] Awa like 2-3 posts (compte `awa`, mot de passe `motdepasse123`) → sur
      chaque post aimé, la page détail → clic sur le nombre → Awa apparaît ;
      sur un post non aimé → l'état vide s'affiche ;
- [ ] le clic sur une ligne du modal mène au profil de la personne ;
- [ ] quand ça marche : compare avec la version en ligne (wakhtaane.netlify.app)
      et avec `src/app/api/posts/[id]/aimants/route.ts` du zip NETLIFY —
      ton code sera proche : c'est le BUT, l'exo t'entraîne au pattern
      « route + fetch + liste » qu'on répète dans toutes les vraies applis.

---

## 📚 Pour aller plus loin (quand TU le sentiras)

- **Vues anonymes** ⚡(v2.8 — le système connecté est FAIT, voir
  `src/hooks/use-enregistrer-vue.ts` et le modèle `VuePost`) : aujourd'hui
  seules les vues de membres CONNECTÉS sont comptées. Comment compter un
  visiteur sans compte SANS le dédoublonner 50 fois ? (piste : empreinte
  IP + fenêtre de temps, dans une table séparée — bon courage !)
- **Notifications réelles** : table `Notification`, alimentée par les likes /
  commentaires / reposts / suivis. L'exo 6 t'aura préparé l'UI.
- **Pages légales** : le proxy déclare déjà `/mentions-legales`,
  `/politique-confidentialite`, `/cgu`, `/cgv`, `/faq` comme publiques —
  mais les pages n'existent pas ! Recopie le squelette de `/a-propos`
  (Server Component + en-tête sticky) et écris les textes. Contribution
  parfaite à deux : les textes par toi, la mise en page par toi aussi ;)
- **Scroll infini** : la suite logique de l'exo 12 — `IntersectionObserver`
  qui déclenche `afficherPlus()` quand on approche du bas du fil.

---

## ✅ Ce qui est DÉJÀ implémenté (à lire, pas à refaire)

| Système | API | UI | Fichiers clés |
|---|---|---|---|
| Likes | `POST/DELETE /api/posts/[id]/aimer` | cœur rose, optimiste | `use-reaction-post.ts` ⚡(v2.13), `carte-post.tsx` |
| **« Je n'aime pas » 👎** ⚡(v2.13) | `POST/DELETE /api/posts/[id]/desaimer` | pouce bas bleu, exclusion mutuelle avec le cœur (pattern YouTube 3 états) | `use-reaction-post.ts`, `desaimer/route.ts`, `carte-post-detaillee.tsx` |
| **Notifications 🔔** ⚡(v2.13) | `GET /api/notifications` + `POST /api/notifications/lecture` | cloche à badge (30 s), page /notifications, 5 types | `lib/notifications.ts`, `cloche-notifications.tsx`, `liste-notifications.tsx` |
| **Listes abonnés/abonnements** ⚡(v2.13) | `GET /api/utilisateurs/[pseudo]/abonnements?liste=…` (API v2.2 réutilisée) | compteurs du profil cliquables → pages | `liste-utilisateurs.tsx`, `bandeau-profil.tsx` |
| **Modal « Aimé par »** ⚡(v2.13) | `GET /api/posts/[id]/aimants` (en ligne seulement — exo 14 en local) | clic sur le nombre de likes → la liste des gens | `modal-aimants.tsx`, `carte-post-detaillee.tsx` |
| Commentaires + réponses | `GET/POST /api/posts/[id]/commentaires` | fils indentés, « En réponse à @x » | `zone-commentaires.tsx` |
| Repost sans texte | `POST/DELETE /api/posts/[id]/repartager` | menu, icône verte, optimiste | `use-repartager-post.ts`, `menu-repost.tsx` |
| Repost avec texte + images | `POST /api/posts` + `citePostId` + `medias` | composeur avec aperçus + « carte dans la carte » | `menu-repost.tsx`, `carte-post.tsx` |
| Upload d'images | `POST /api/upload/post-images` (sharp → WebP, disque OU Cloudinary) | bouton 📷 + aperçus, partagés | `use-upload-images.ts`, `apercu-medias.tsx`, `fenetre-post.tsx`, `menu-repost.tsx` |
| Abonnements | `POST/DELETE /api/utilisateurs/[pseudo]/abonnements` | bouton Suivre/Suivi, compteurs réels | `use-abonnement.ts`, `bandeau-profil.tsx` |
| **Modifier un post** ⚡(v2.4) | `PATCH /api/posts/[id]` (texte + images) | « Modifier » dans le menu « ... », fenêtre pré-remplie | `modal-edition-post.tsx`, `menu-options-post.tsx` |
| **Éditer son profil** ⚡(v2.4) | `PATCH /api/utilisateurs/moi` + `POST /api/upload/photo-profil` | « Modifier le profil » (photo, prénom, nom, bio) | `modal-edition-profil.tsx`, `bandeau-profil.tsx` |
| **Fil fusionné + onglets** ⚡(v2.4) | `GET /api/posts?filtre=tout\|abonnements` | « X a repartagé » + onglets Pour toi / Abonnements | `elements-fil.ts` (lib), `element-fil.tsx`, `feed.tsx` |
| **Déploiement** ⚡(v2.5) | — | — | `netlify.toml`, `stockage-images.ts`, `GUIDE-DEPLOIEMENT-NETLIFY.md` |
| **Compteurs de vues** ⚡(v2.8) | `POST /api/posts/[id]/vue` | carte affichée 1 s → vue comptée, 1× par personne et par post ; « X vues » sur les cartes + total sur le profil | `use-enregistrer-vue.ts`, `VuePost` (schéma), `vue/route.ts` |
| **Onglets profil « Commentaires » / « Reposts »** ⚡(v2.8) | chargés par la page profil (serveur) | vraies listes, plus de « Bientôt disponible » | `contenu-onglet-profil.tsx` |
| **Onglet profil « Aimés »** ⚡(v2.9) | chargé par la page profil (serveur) | vraies CartePost + drapeaux du visiteur (l'exo 10 reste valable en local) | `contenu-onglet-profil.tsx`, `page.tsx` |
| **Thème maison (sans next-themes)** ⚡(v2.8) | — | clair / sombre / système + anti-flash ; fixe l'erreur console React 19.2 « Encountered a script tag » | `fournisseur-theme.tsx`, `layout.tsx` |

> ⚡ Chaque endroit modifié par l'assistant porte un marqueur `// ⚡(vX.Y)` —
> ouvre `CHANGELOG.md` à la racine pour la liste complète des versions.

**Règle métier à retenir** (écrite en détail dans `prisma/schema.prisma`) :
- Reposter sans texte → une ligne dans la table `Repost`
- Reposter avec texte (et/ou images) → un NOUVEAU post avec `citePostId`
- Répondre à une réponse → la réponse se range sous la RACINE du fil
  (aplatissement à 1 niveau, comme sur X)
