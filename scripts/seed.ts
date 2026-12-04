// ============================================================================
//  SCRIPT : seed — remplir la BDD de dev avec des données de test
// ----------------------------------------------------------------------------
//  Usage : bun run scripts/seed.ts      (ou `bun run db:seed` via package.json)
//
//  ⚠️ Le script RÉINITIALISE les tables (utilisateur, post, media, like,
//     commentaire, repost, abonnement) — à ne lancer qu'en dev, jamais
//     avec de vraies données !
//
//  Il crée 3 utilisateurs (mot de passe : « motdepasse123 » pour tous) :
//   - awa     (Awa Ndiaye)      — 2 posts
//   - moussa  (Moussa Diallo)   — 2 posts
//   - khadija (Khadija Sow)     — 1 post
//  Puis quelques interactions : likes, des commentaires, un repost, un
//  abonnement… et une CITATION (repost avec texte) pour tester le rendu.
//
// ⚡(v2.8→v2.13) — les VUES : chaque post reçoit un compteur de départ ET
//  quelques lignes dans VuePost (le registre de dédoublonnage).
//  ⚡(v2.13) — CHANGEMENT D'ESPRIT : avant, les compteurs étaient gonflés
//  « pour faire réaliste » (34, 47…) SANS lignes de registre derrière —
//  d'où ces profils affichant des dizaines de vues alors que personne
//  n'était passé (signalement de l'apprenti). Désormais le seed applique
//  LA règle affichée dans l'app : UNE PERSONNE = UNE VUE. Chaque compteur
//  est ÉGAL au nombre de lignes du registre pour ce post, zéro compris.
//
//  Remarque technique : on importe le client Prisma directement depuis
//  src/generated/prisma (pas depuis @/lib/db) pour éviter que bun ait à
//  résoudre l'alias "@/" — bun ne lit pas tsconfig.json pour les scripts.
// ============================================================================

import { PrismaClient } from "../src/generated/prisma";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  console.log("→ Nettoyage des tables (dev)…");
  // Ordre important : les enfants d'abord (sinon les cascades feraient le job,
  // mais on est explicite pour voir la logique de dépendance).
  // ⚡(v2.8) — VuePost nettoyée aussi (enfant de Post ET Utilisateur).
  await db.vuePost.deleteMany();
  await db.commentaire.deleteMany();
  await db.like.deleteMany();
  await db.repost.deleteMany();
  await db.abonnement.deleteMany();
  await db.media.deleteMany();
  await db.post.deleteMany();
  await db.utilisateur.deleteMany();

  console.log("→ Hachage des mots de passe (bcrypt)…");
  const motDePasseHash = await bcrypt.hash("motdepasse123", 10);

  console.log("→ Création des utilisateurs…");
  const awa = await db.utilisateur.create({
    data: {
      email: "awa@wakhtaane.test",
      pseudo: "awa",
      prenoms: "Awa",
      nom: "Ndiaye",
      motDePasse: motDePasseHash,
      couleur: "#0d9488", // teal
      initiales: "AN",
      bio: "Wakhâl dara ! Couleurs de Dakar et thériers de Thiès.",
    },
  });

  const moussa = await db.utilisateur.create({
    data: {
      email: "moussa@wakhtaane.test",
      pseudo: "moussa",
      prenoms: "Moussa",
      nom: "Diallo",
      motDePasse: motDePasseHash,
      couleur: "#b45309", // ambre
      initiales: "MD",
      bio: "Coder, mangé, dormir — et recommencer.",
    },
  });

  const khadija = await db.utilisateur.create({
    data: {
      email: "khadija@wakhtaane.test",
      pseudo: "khadija",
      prenoms: "Khadija",
      nom: "Sow",
      motDePasse: motDePasseHash,
      couleur: "#9333ea", // violet
      initiales: "KS",
      bio: "Étudiante. Fan de cinéma sénégalais.",
    },
  });

  console.log("→ Création des publications…");
  const postAwa1 = await db.post.create({
    data: {
      auteurId: awa.id,
      vues: 2, // ⚡(v2.13) — COHÉRENT : moussa et khadija
                 // l'ont vue (voir le registre VuePost plus bas)
      contenu:
        "Première publication sur Wakhtâane ! Ravi de vous retrouver ici.\nOn dit wakhâl dara — racontez ce qui vous tient à cœur !",
    },
  });

  const postAwa2 = await db.post.create({
    data: {
      auteurId: awa.id,
      vues: 0, // ⚡(v2.13) — personne ne l'a encore vue
      contenu:
        "Petit café au quartier ce matin. Dakar ne dort jamais, même à 6 h le marché est déjà plein.",
    },
  });

  const postMoussa1 = await db.post.create({
    data: {
      auteurId: moussa.id,
      vues: 0, // ⚡(v2.13) — personne ne l'a encore vue
      contenu:
        "Journée code : j'ai appris les composants serveur de Next.js. Une merveille — les données se chargent AVANT d'envoyer le HTML au navigateur !",
    },
  });

  const postMoussa2 = await db.post.create({
    data: {
      auteurId: moussa.id,
      vues: 1, // ⚡(v2.13) — awa l'a vue (registre plus bas)
      contenu:
        "Test des likes maintenant. Allez-y, cliquez sur le cœur sous ce post : la mise à jour optimiste vous surprendra.",
    },
  });

  const postKhadija = await db.post.create({
    data: {
      auteurId: khadija.id,
      vues: 2, // ⚡(v2.13) — awa et moussa l'ont vue
      contenu:
        "Un classique du cinéma sénégalais à revoir absolument : « Touki-Bouki » de Djibril Diop Mambéty. Chef-d'œuvre.",
    },
  });

  // Une citation (repost AVEC texte) : Khadija commente le post de Moussa
  // en le citant — c'est exactement le « retweet avec commentaire ».
  await db.post.create({
    data: {
      auteurId: khadija.id,
      vues: 0, // ⚡(v2.13) — la citation : personne
      contenu: "Voilà exactement ce que je ressens en cours d'algo.",
      citePostId: postMoussa2.id,
    },
  });

  console.log("→ Création des interactions…");
  await db.like.createMany({
    data: [
      { postId: postAwa1.id, utilisateurId: moussa.id },
      { postId: postAwa1.id, utilisateurId: khadija.id },
      { postId: postMoussa2.id, utilisateurId: awa.id },
      { postId: postKhadija.id, utilisateurId: awa.id },
      { postId: postKhadija.id, utilisateurId: moussa.id },
    ],
  });

  // Commentaire RACINE de Moussa sous le post d'Awa…
  const commentaireMoussa = await db.commentaire.create({
    data: {
      postId: postAwa1.id,
      auteurId: moussa.id,
      contenu: "Bienvenue Awa ! Le design est très propre, bravo à l'équipe.",
    },
  });

  // …et sa RÉPONSE de Khadija (repondAId → commentaire de Moussa) :
  // c'est le fil de discussion imbriqué façon X.
  await db.commentaire.create({
    data: {
      postId: postAwa1.id,
      auteurId: khadija.id,
      repondAId: commentaireMoussa.id, // ← le lien vers le commentaire parent
      contenu: "+1, et la version sombre est superbe aussi.",
    },
  });

  // Une RÉPONSE À LA RÉPONSE (Awa répond à Khadija). L'API aplatit
  // automatiquement vers la racine du fil — dans le seed on écrit donc
  // directement repondAId = commentaire racine (même résultat final).
  await db.commentaire.create({
    data: {
      postId: postAwa1.id,
      auteurId: awa.id,
      repondAId: commentaireMoussa.id, // racine du fil (aplati, comme via l'API)
      contenu: "Merci vous deux ! On a mis le paquet sur les détails.",
    },
  });

  // Repost SANS texte : Awa repartage le post de Khadija
  await db.repost.create({
    data: { postId: postKhadija.id, utilisateurId: awa.id },
  });

  // Abonnements : Awa suit Moussa et Khadija ; Moussa suit Awa
  await db.abonnement.createMany({
    data: [
      { abonneId: awa.id, cibleId: moussa.id },
      { abonneId: awa.id, cibleId: khadija.id },
      { abonneId: moussa.id, cibleId: awa.id },
    ],
  });

  // ⚡(v2.8) — Quelques VUES enregistrées (le registre de dédoublonnage).
  // Grâce à elles, si tu te connectes en « awa » et que tu restes 1 seconde
  // devant le post de Moussa sur les likes : l'API répondra « déjà vue » et
  // le compteur ne bougera PAS — la preuve que le dédoublonnage marche.
  // ⚡(v2.13) — et les compteurs ci-dessus sont désormais ÉGAUX au contenu
  // de CE registre : le seed est honnête, comme l'app.
  await db.vuePost.createMany({
    data: [
      { postId: postMoussa2.id, utilisateurId: awa.id },  // awa a déjà vu le post likes
      { postId: postKhadija.id, utilisateurId: awa.id },  // …et le post cinéma
      { postId: postAwa1.id, utilisateurId: moussa.id },  // moussa a vu le 1er post d'awa
      { postId: postAwa1.id, utilisateurId: khadija.id }, // khadija aussi
      { postId: postKhadija.id, utilisateurId: moussa.id },
    ],
  });

  const resume = {
    utilisateurs: await db.utilisateur.count(),
    posts: await db.post.count(),
    likes: await db.like.count(),
    commentaires: await db.commentaire.count(),
    reposts: await db.repost.count(),
    abonnements: await db.abonnement.count(),
    vuesEnregistrees: await db.vuePost.count(), // ⚡(v2.8)
  };
  console.log("Seed terminé :", resume);
  console.log("\nConnexion de test :");
  console.log("  email : awa@wakhtaane.test   mot de passe : motdepasse123");
  console.log("  (idem pour moussa@wakhtaane.test et khadija@wakhtaane.test)");
}

main()
  .catch((erreur) => {
    console.error("Erreur de seed :", erreur);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
