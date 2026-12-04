# LISEZ-MOI — Wakhtâane v2.13 « Vie sociale »

> Cette version livre : le bouton **« Je n'aime pas »** (👍👎 façon YouTube),
> le **système de notifications** (cloche + page), les **listes « Abonnés /
> Abonnements »**, le modal **« Aimé par »** (qui a aimé ton post), des
> **vues honnêtes** (fini les 30 vues fantômes), le **total de vues retiré
> du profil**, les **onglets du profil réparés sur mobile**, et la
> **correction de ton exo 10** (il était presque bon — les deux bugs sont
> expliqués plus bas).
>
> **Les deux zips** : `wakhtaane-v2.13-local.zip` (ton projet VSCode complet,
> SQLite, avec l'exo 14 à faire) et `wakhtaane-v2.13-netlify.zip` (le même
> projet pour ton dépôt GitHub → Netlify, avec la solution de l'exo 14).
> La seule différence de CODE entre les deux : la route `/api/posts/[id]/aimants`
> + son fetch dans le modal — tout le reste est identique.

---

## Sommaire

1. [Ton exo 10 : verdict et correction](#1-ton-exo-10--verdict-et-correction)
2. [« Je n'aime pas » : comment les autres font](#2--je-naime-pas--comment-les-autres-font)
3. [Notifications : comment ça marche (et jusqu'où on peut aller)](#3-notifications--comment-ça-marche-et-jusquoù-on-peut-aller)
4. [Les vues : pourquoi 30, et comment c'est réparé](#4-les-vues--pourquoi-30-et-comment-cest-réparé)
5. [Ta version locale est-elle à jour ?](#5-ta-version-locale-est-elle-à-jour-)
6. [Le cheminement : quoi faire, dans quel ordre](#6-le-cheminement--quoi-faire-dans-quel-ordre)
7. [Migration de la base (obligatoire, 1 commande)](#7-migration-de-la-base-obligatoire-1-commande)

---

## 1. Ton exo 10 : verdict et correction

**Verdict : tu avais raison à ~90 %.** La requête serveur (`like.findMany` sur
le profil VISITÉ, tri JavaScript sur `createdAt`, drapeaux pour le VISITEUR) :
exactement la solution. Le branchement des props (`aimes`, `profil.aimes`) :
parfait. Il restait **deux bugs d'affichage** — et le deuxième explique
pourquoi « ça ne s'affiche pas ».

### Bug n°1 (le gros) : un `return` INATTEIGNABLE

Ton code (simplifié) :

```tsx
if (aimes.length === 0) {
  return ( /* … état vide … */ );

  return (                      // ← ce bloc ne s'exécutera JAMAIS
    <div>                       //    il est APRÈS le return au-dessus,
      {aimes.map((postAime) => ( //    à l'intérieur du même if
        <CartePost … />
      ))}
    </div>
  );
}
```

Un `return` quitte la fonction immédiatement : tout ce qui suit dans le
MÊME bloc est du code mort. Conséquence selon les cas :

- `aimes.length === 0` → l'état vide s'affiche (ça marchait) ;
- `aimes.length > 0` → le `if` entier est sauté… et comme ton bloc était le
  DERNIER de la fonction, le composant se termine **sans rien renvoyer** →
  React affiche… rien. C'est exactement ton symptôme : « à l'onglet aimé,
  cela ne s'affiche pas ».

### Bug n°2 : il manquait le `if (ongletActif === "aimes")`

Chaque onglet teste la sienne : `if (ongletActif === "posts")`, `"commentaires"`,
`"reposts"`… Le tien testait seulement `aimes.length` — le rendu des aimés
n'était pas RATTACHÉ à son onglet. Ça « marcherait » par accident tant que
c'est le dernier cas… puis ça casserait au premier ajout d'un 5e onglet.

### La correction (3 lignes à déplacer)

```tsx
// --- Onglet Aimés ---
if (ongletActif === "aimes") {          // ← bug 2 : le rattacher à l'onglet
  if (aimes.length === 0) {
    return ( /* … état vide … */ );
  }
  return (                              // ← bug 1 : HORS du if "vide"
    <div>
      {aimes.map((postAime) => (
        <CartePost key={postAime.id} post={postAime} utilisateur={utilisateurConnecte} />
      ))}
    </div>
  );
}
```

**La leçon à retenir** (elle vaut pour tous tes futurs composants) : le
composant est une cascade de `if → return`. Chaque `return` est une PORTE de
sortie — vérifie toujours que le chemin que tu veux (la liste) a bien la
sienne. Et un code situé après un `return`, dans le même bloc, n'existe pas.

✅ Ton zip local v2.13 intègre la version corrigée (identique à celle qui
tourne en ligne depuis la v2.9) — compare avec ta tentative, les deux bugs
sont aux mêmes endroits. **Exo 10 validé et clos.**

---

## 2. « Je n'aime pas » : comment les autres font

Ta question était : « je ne sais pas comment ça se fait habituellement ». En
vrai il n'y a QUASI qu'une seule école — celle que tu as devinée avec ton
« 2e option » :

**Le pattern à trois états (YouTube, Reddit, anciennement Facebook) :**

```
            clic ❤️              clic ❤️
   NEUTRE ──────────► J'AIME ──────────► NEUTRE     (re-clic = on retire)
     │                   ▲
     │ clic 👎           │ clic ❤️ (le 👎 saute)
     ▼                   │
   JE N'AIME PAS ───────┘
```

- Tu aimes → si un « je n'aime pas » traînait, **il disparaît** ;
- Tu cliques « je n'aime pas » → si un like traînait, **il disparaît** ;
- Re-cliquer le même bouton → retour au neutre. **Jamais deux à la fois.**

Et **X/Twitter n'a volontairement PAS de pouce bas** : leur argument est
qu'un bouton public « je n'aime pas » sert surtout à harceler (brigading).
C'est pour ça qu'ici : le compteur existe (statistique pour l'auteur) mais
**aucune notification n'est envoyée** — on ne prévient jamais quelqu'un
qu'on a détesté son post. Choix d'UX assumé, documenté dans le code.

**Côté technique** (voir `src/hooks/use-reaction-post.ts` et les deux routes
`/aimer` + `/desaimer`) : l'exclusion est appliquée DEUX fois — côté
interface (optimiste : les deux boutons se mettent à jour instantanément)
et côté serveur (liker SUPPRIME la ligne Desaime, et inversement : c'est la
BDD qui a le dernier mot, donc un double-clic rapide ne peut jamais créer
l'état interdit).

---

## 3. Notifications : comment ça marche (et jusqu'où on peut aller)

### Ce qui est livré : le centre de notifications DANS l'app

```
quelqu'un like/commente/repartage/cite/suit
        │  (la route API écrit UNE ligne)
        ▼
   table Notification  ──►  la cloche 🔔 (badge rouge, +1 toutes les 30 s)
                          └►  page /notifications (la liste, tout-lu auto)
```

- **La cloche** (`cloche-notifications.tsx`) : dans la barre haute, badge
  rouge avec le nombre de non-lues, rafraîchi au chargement puis toutes les
  30 secondes.
- **La page** `/notifications` : « Awa Ndiaye a aimé ta publication », avec
  l'avatar, un extrait du post, la date, un point sur les non-lues — et le
  clic mène au post. Ouvrir la page marque tout comme lu (comme X).
- **Cinq types** : like ❤️, commentaire 💬, repost 🔁, citation ❝, abonnement ➕.
- **La règle d'or** (dans `src/lib/notifications.ts`) : jamais de
  notification à soi-même, et une notification ratée ne casse JAMAIS
  l'action qui la déclenche.

### Ta vraie question : « et sur mobile, dans le panneau avec WhatsApp/YouTube ? »

Honnêtement, parce que ça mérite une réponse claire :

| Étage | Ce que c'est | Ce qu'il faut | Statut |
|---|---|---|---|
| **1. Centre interne** (livré) | la cloche DANS l'app | rien de plus | ✅ en place |
| **2. Web Push** | la notif arrive dans le panneau du téléphone, app fermée | un service worker, des clés VAPID, la permission « Autoriser les notifications », et l'app installée en PWA sur iPhone (« Ajouter à l'écran d'accueil ») ; sur Android/Chrome ça marche depuis le navigateur | faisable plus tard (1-2 versions de travail) |
| **3. Notif native façon WhatsApp** | icône sur l'écran, badge, sons par contact | une VRAIE application compilée (React Native / Flutter) publiée sur les stores — un site web N'A PAS le droit de faire ça | hors périmètre d'un site web |

Concrètement : l'étage 2 (Web Push) est la suite logique quand tu voudras —
dis-le-moi et je te le prépare en exercice guidé ou en version prête. La
plupart des web-apps sociales s'arrêtent là.

**Pourquoi 30 secondes de « polling » et pas du temps réel ?** Simplicité :
une requête légère toutes les 30 s est invisible pour une beta. Le temps
réel existe (WebSockets / Server-Sent Events) mais demande un serveur qui
garde la connexion ouverte — c'est une évolution, documentée dans le code.

---

## 4. Les vues : pourquoi 30, et comment c'est réparé

Tu avais deviné juste : **c'était fait exprès… et c'était une mauvaise
idée.** Le `seed.ts` de la v2.8 écrivait des compteurs « de démo » (34, 47,
21 vues…) pour « faire réaliste », SANS aucune ligne dans le registre
`VuePost` derrière. Résultat : des vues de fantômes, contraires à la règle
affichée dans l'app (« une personne = une vue »).

Ce qui change en v2.13 :

1. **Le seed est honnête** : chaque compteur est ÉGAL au registre (2 vues =
   2 lignes, zéro compris).
2. **Nouveau script** `scripts/reinitialiser-vues.ts` (`bun run db:vues`) :
   recalcule chaque compteur depuis le registre — **pour remettre TA base
   d'aplomb sans perdre tes données** (contrairement à un re-seed).
3. **Le total de vues a disparu du profil** (ta demande) : il reste des
   vues post par post, sur les cartes et la page détail. La page profil
   gagne au passage une requête de moins.

Et pour répondre à « est-ce que ça peut baisser/augmenter » : le compteur
ne fait que monter (chaque première vue d'une personne l'incrémente,
re-regarder ne compte plus jamais). Seul le script `db:vues` peut le
recalculer à la baisse — et il ne fait que rétablir la vérité du registre.

---

## 5. Ta version locale est-elle à jour ?

**Réponse courte : oui, à un détail près.** Après ton zip v2.12.1 + ton exo
10 : le seul écart avec la version en ligne était **l'onglet « Aimés »**
(solution visible en ligne depuis la v2.9, exercice chez toi). Tout le reste
(layout v2.10-2.12, corrections de bugs, confirmation de mot de passe…) était
identique. Depuis, la v2.12.1 t'a aussi apporté le correctif du repost
« n'existe plus » et le débranchement Neon documenté.

**Après la v2.13**, le tableau devient :

| Fonctionnalité | En ligne (netlify) | Ton local (v2.13) |
|---|---|---|
| Onglet « Aimés » du profil | ✅ | ✅ (solution intégrée — exo 10 clos) |
| Bouton « Je n'aime pas » | ✅ | ✅ |
| Notifications (cloche + page) | ✅ | ✅ |
| Listes abonnés/abonnements | ✅ | ✅ |
| Modal « Aimé par » | ✅ solution complète | 🎯 **ton exo 14** (coquille prête) |
| Vues honnêtes + pas de total sur le profil | ✅ | ✅ |
| Onglets profil réparés mobile | ✅ | ✅ |

---

## 6. Le cheminement : quoi faire, dans quel ordre

Le détail pas à pas est dans `TODO-DEMARRAGE.md` (mis à jour). Le résumé :

1. **Sauvegarde** ton dossier local actuel (copie quelque part).
2. **Applique le zip local v2.13** — il contient maintenant un `.env` prêt
   pour SQLite (`DATABASE_URL="file:./db/custom_wakhtaane.db"`) : **Neon est
   débranché d'office**, l'erreur « Can't reach database server » disparaît.
   (Pour rebrancher Neon un jour : `REBRANCHER-NEON.md`, 4 lignes.)
3. `bun run db:push` (nouvelles tables Notification + Desaime) puis
   `bun run db:vues` (compteurs de vues remis d'aplomb). Relance `bun run dev`.
4. **Corrige ton exo 10** avec les 3 lignes du §1 (ou garde la version
   intégrée — mais fais la correction toi-même AU MOINS une fois : c'est la
   leçon « return » qui compte).
5. ** teste les nouveautés** : 👎 vs ❤️ (clique l'un puis l'autre), la
   cloche (connecte 2 comptes dans 2 navigateurs), les compteurs du profil,
   les onglets en mode mobile (F12 → responsive).
6. **Mets à jour la version en ligne** : copie le CONTENU du zip netlify
   dans ton dépôt GitHub (tout remplacer), commit, push → Netlify rebuild
   et applique la migration tout seul (le `db push` du build).
7. **Seulement ensuite : écris l'exo 14** (« Aimé par ») en local, avec
   EXERCICES-PRATIQUE.md sous les yeux et la solution qui tourne en ligne
   comme référence.

---

## 7. Migration de la base (obligatoire, 1 commande)

La v2.13 ajoute DEUX tables (`Notification`, `Desaime`) — additive, aucune
donnée perdue :

- **local** : `bun run db:push` (puis `bun run db:vues` pour les compteurs) ;
- **en ligne** : RIEN à faire — le build Netlify exécute `prisma db push`
  automatiquement à chaque déploiement (en place depuis la v2.8).

---

*Comme toujours : chaque modification porte son marqueur `⚡(v2.13)` dans le
code — `rg "v2.13" src prisma scripts` pour les lister. Le détail technique
complet est dans `CHANGELOG.md` (entrée v2.13).*
