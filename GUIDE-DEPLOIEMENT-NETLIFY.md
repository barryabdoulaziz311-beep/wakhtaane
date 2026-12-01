# 🚀 Guide de déploiement — Wakhtâane sur Netlify (v2.5)

> Objectif : ton app en ligne, gratuitement, avec des utilisateurs réels.
> Budget : **0 FCFA** (tout est sur les offres gratuites).
> Durée : ~45 minutes la première fois.
>
> Ce guide part de zéro et explique CHAQUE étape — copie les commandes
> telles quelles. En cas de doute, le tableau « Problèmes connus » est
> en bas de page.

---

## Vue d'ensemble : ce qui change entre dev et prod

| | Dev (ta machine) | Prod (Netlify) |
|---|---|---|
| Base de données | SQLite (fichier local) | **PostgreSQL** (Neon) |
| Images uploadées | disque `public/uploads/` | **Cloudinary** (le disque Netlify est éphémère) |
| Variables d'env | fichier `.env` | panneau Netlify « Environment variables » |
| Schéma Prisma | `provider = "sqlite"` | basculé en `postgresql` par `scripts/build-netlify.sh` |

Les fichiers déjà préparés pour toi (rien à créer) :

- `netlify.toml` — la config du déploiement (build + plugin Next.js)
- `scripts/build-netlify.sh` — bascule le schéma vers PostgreSQL et build
- `src/lib/stockage-images.ts` — écrit sur le disque OU vers Cloudinary selon la config
- `.env.example` — la liste des variables avec explications

---

## Étape 0 — Prérequis (5 min)

1. Un compte **GitHub** (gratuit) — https://github.com
2. Un compte **Netlify** (gratuit) — https://netlify.com → « Sign up with GitHub »
3. Un compte **Neon** (gratuit) pour la base PostgreSQL — https://neon.tech
4. Un compte **Cloudinary** (gratuit) pour les images — https://cloudinary.com
5. **Git installé** sur ta machine (`git --version` doit répondre)

---

## Étape 1 — Mettre le projet sur GitHub (10 min)

Netlify déploie à partir de GitHub : à chaque `git push`, le site se
reconstruit tout seul.

```bash
cd chemin/vers/wakhtaane

# Initialise le dépôt (si ce n'est pas déjà fait)
git init
git add .
git commit -m "Wakhtâane v2.5 — prête pour le déploiement"

# Crée le dépôt sur github.com (bouton « New repository », nomme-le
# wakhtaane, NE coche PAS « Add a README »), puis :
git remote add origin https://github.com/TON-PSEUDO/wakhtaane.git
git branch -M main
git push -u origin main
```

⚠️ **Vérifie avant le push** : le fichier `.env` ne doit PAS partir.
C'est le rôle de `.gitignore` (ligne `.env*`) — tu peux vérifier avec :

```bash
git status                    # .env ne doit pas apparaître dans « to be committed »
git ls-files | grep -i env    # doit répondre uniquement « .env.example »
```

---

## Étape 2 — Créer la base PostgreSQL sur Neon (10 min)

1. Connecte-toi sur https://neon.tech → **Create project** → nomme-le
   `wakhtaane` (région : la plus proche, ex. Frankfurt).
2. Sur le tableau de bord, cherche **Connection string** et copie l'URL.
   Elle ressemble à :
   ```
   postgresql://neondb_owner:xxxxxxxx@ep-wakhtaane-123456.eu-central-1.aws.neon.tech/neondb?sslmode=require
   ```
   Garde-la de côté (elle n'apparaît pas toujours deux fois — bouton
   « Reset password » si tu la perds).

> Pourquoi Neon et pas un autre ? L'offre gratuite ne s'endort pas aussi
> vite que ses concurrents, et la base est du PostgreSQL « normal ». Si tu
> préfères Supabase, ça marche pareil — prends juste leur « Connection
> string » postgres.

---

## Étape 3 — Créer les tables dans la base (5 min)

Depuis **ta machine**, dans le dossier du projet, on pousse le schéma vers
la base distante. Prisma lit `DATABASE_URL` pour savoir où aller :

```bash
# PowerShell / terminal — remplace par TON URL Neon
$env:DATABASE_URL="postgresql://neondb_owner:xxxx@ep-xxxx.neon.tech/neondb?sslmode=require"   # Windows PowerShell
# export DATABASE_URL="postgresql://..."                                                     # Linux/Mac

# La bascule sqlite → postgresql (identique au script de build) :
# PowerShell :
(Get-Content prisma/schema.prisma) -replace 'provider = "sqlite"', 'provider = "postgresql"' | Set-Content prisma/schema.prisma
# Linux/Mac :
# sed -i 's/provider = "sqlite"/provider = "postgresql"/' prisma/schema.prisma

# Crée les tables + régénère le client :
bun run db:generate
bunx prisma db push

# ⚠️ REVIENS EN ARRIÈRE après le push (pour retrouver ton dev SQLite) :
# PowerShell :
(Get-Content prisma/schema.prisma) -replace 'provider = "postgresql"', 'provider = "sqlite"' | Set-Content prisma/schema.prisma
# Linux/Mac :
# sed -i 's/provider = "postgresql"', 'provider = "sqlite"' prisma/schema.prisma
```

`prisma db push` crée toutes les tables (Utilisateur, Post, Media, Like,
Commentaire, Repost, Abonnement) dans la base Neon. C'est fait **une seule
fois** — ensuite, l'app en ligne s'en sert toute seule.

> Optionnel — des données de démonstration en ligne :
> `bun run scripts/seed.ts` avec DATABASE_URL toujours pointé vers Neon
> (le seed crée awa / moussa / khadija avec leurs mots de passe de dev —
> à ne faire que pour une démo, pas pour une vraie ouverture).

---

## Étape 4 — Configurer Cloudinary (5 min)

1. Connecte-toi sur https://cloudinary.com → tableau de bord.
2. Repère les 3 valeurs : **Cloud name**, **API Key**, **API Secret**
   (section « Product Environment Credentials »).
3. Garde-les de côté pour l'étape 5.

Sans Cloudinary configuré, l'app marche quand même — mais les images
uploadées disparaissent à chaque déploiement (disque éphémère).

---

## Étape 5 — Créer le site sur Netlify (10 min)

1. https://app.netlify.com → **Add new site** → **Import an existing
   project** → choisis ton dépôt GitHub `wakhtaane`.
2. Netlify lit `netlify.toml` : la commande de build et le plugin sont
   déjà remplis. **Ne change rien**, clique **Deploy site**.
3. Le premier build démarre. Il va ÉCHOUER (normal !) si les variables
   d'environnement ne sont pas encore définies. C'est l'étape 6.

---

## Étape 6 — Les variables d'environnement (5 min)

Dans Netlify : **Site configuration** → **Environment variables** →
**Add a variable** (bouton « Import from a .env file » possible aussi) :

| Clé | Valeur | Obligatoire ? |
|---|---|---|
| `DATABASE_URL` | l'URL PostgreSQL de l'étape 2 | ✅ OUI |
| `JWT_SECRET` | une chaîne longue et aléatoire | ✅ OUI |
| `NEXT_PUBLIC_URL_SITE` | `https://TON-SITE.netlify.app` (le nom affiché après le 1er deploy) | recommandé |
| `CLOUDINARY_CLOUD_NAME` | l'étape 4 | pour les images |
| `CLOUDINARY_API_KEY` | l'étape 4 | pour les images |
| `CLOUDINARY_API_SECRET` | l'étape 4 | pour les images |

Générer un `JWT_SECRET` (Node doit être installé) :

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

⚠️ SANS `JWT_SECRET`, toutes les connexions échouent en prod (la fonction
`creerJeton()` du serveur refuse de démarrer sans lui).

Après avoir tout défini : **Deploys** → **Trigger deploy** →
**Clear cache and deploy site**.

---

## Étape 7 — Vérifier que tout marche (5 min)

Ouvre ton URL Netlify (`https://quelque-chose.netlify.app`) et déroule :

- [ ] La page `/connexion` s'affiche
- [ ] Inscription d'un compte → tu arrives sur le fil
- [ ] Publication d'un post texte → il apparaît
- [ ] Publication avec image → l'image s'affiche **ET** son URL commence
      par `res.cloudinary.com` (sinon Cloudinary n'est pas pris en compte)
- [ ] Like / commentaire / repost → les compteurs bougent
- [ ] Menu « ... » → Copier le lien → le lien s'ouvre dans un onglet
      incognito (page publique)
- [ ] « Modifier la publication » → le texte change
- [ ] Profil → « Modifier le profil » → bio + photo
- [ ] Suivre un autre utilisateur → l'onglet « Abonnements » du fil montre
      ses posts

---

## Et après ? (le domaine, les mises à jour)

**Publier une mise à jour** : `git add . && git commit -m "..." && git push`
→ Netlify rebuild tout seul (~2 min). C'est TOUT.

**Un vrai nom de domaine** (optionnel, payant) : Netlify →
**Domain management** → achète (`wakhtaane.com`…) ou connecte un domaine
déjà possédé. Pense à mettre à jour `NEXT_PUBLIC_URL_SITE`.

---

## Problèmes connus

| Symptôme | Cause | Solution |
|---|---|---|
| Build réussit mais inscription échoue (500) | `DATABASE_URL` absente ou fausse | Vérifie la variable Netlify + `?sslmode=require` en fin d'URL |
| Connexion impossible / erreur serveur au login | `JWT_SECRET` non défini | Ajoute-le (étape 6) puis redeploy |
| Les images disparaissent après un déploiement | Cloudinary non configuré | Ajoute les 3 variables CLOUDINARY_* |
| « Error: P1001 : Can't reach database server » | Base Neon endormie ou URL périmée | Ouvre le dashboard Neon (elle se réveille), vérifie l'URL |
| Build échoue sur `prisma generate` | Le schéma référence sqlite au moment du build | Vérifie que `netlify.toml` appelle bien `bash scripts/build-netlify.sh` |
| Les pages API renvoient 404 | Plugin Next.js absent | Le `[[plugins]]` de netlify.toml s'en charge — ne le retire pas |

---

*Guide ajouté en ⚡(v2.5) — voir CHANGELOG.md pour l'historique complet
du projet.*
