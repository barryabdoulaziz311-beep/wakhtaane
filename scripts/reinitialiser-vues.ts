// ============================================================================
//  ⚡(v2.13) SCRIPT : reinitialiser-vues — remettre les compteurs de vues
//  d'aplomb APRÈS l'ancien seed gonflé
// ----------------------------------------------------------------------------
//  POURQUOI CE SCRIPT ?
//  Les seeds d'avant la v2.13 écrivaient des compteurs de vues « de démo »
//  (34, 47…) sans aucune ligne dans le registre VuePost : les profils
//  affichaient des dizaines de vues alors que personne n'était passé.
//  Ce script RECALCULE chaque compteur depuis le registre — la définition
//  officielle d'une vue dans Wakhtâane :
//
//      nombre de vues d'un post = nombre de PERSONNES distinctes qui l'ont
//      vu (une ligne par couple (post, utilisateur) dans VuePost)
//
//  Ce qu'il fait, pour CHAQUE post :
//   1. compte ses lignes dans VuePost (groupé par postId — une seule requête) ;
//   2. met à jour Post.vues avec ce chiffre (honnête, même si c'est 0).
//
//  Usage : bun run scripts/reinitialiser-vues.ts
//  (ou : bunx tsx scripts/reinitialiser-vues.ts selon ton installation)
//
//  ⚠️ Sans effet sur les vues À VENIR : après ce script, tout redevient
//     normal — une nouvelle vue (première fois qu'une personne voit un
//     post) incrémente le compteur, comme d'habitude.
// ============================================================================

// Import direct du client généré (comme seed.ts : bun ne résout pas l'alias
// "@/lib/db" dans un script — il ne lit pas tsconfig.json pour les scripts).
import { PrismaClient } from "../src/generated/prisma";

const db = new PrismaClient();

async function main() {
  console.log("→ Comptage des vues RÉELLES (registre VuePost)…");

  // groupBy : UNE requête qui rend [{ postId, _count }] — le nombre de
  // lignes de VuePost pour chaque post. C'est la définition même de la vue.
  const comptages = await db.vuePost.groupBy({
    by: ["postId"],
    _count: { id: true },
  });

  // Une map postId → nombre de vues réelles, pour lire vite ensuite
  const vuesReelles = new Map(comptages.map((c) => [c.postId, c._count.id]));

  console.log(`→ ${comptages.length} post(s) ont au moins une vue enregistrée.`);

  // Tous les posts (même ceux à 0 vue — il faut les remettre à zéro !)
  const posts = await db.post.findMany({ select: { id: true, vues: true } });

  let corrections = 0;
  for (const post of posts) {
    const reel = vuesReelles.get(post.id) ?? 0; // pas de ligne = 0 vue
    if (post.vues !== reel) {
      console.log(
        `   • post ${post.id} : ${post.vues} → ${reel} vue(s) réelle(s)`
      );
      await db.post.update({
        where: { id: post.id },
        data: { vues: reel },
      });
      corrections++;
    }
  }

  if (corrections === 0) {
    console.log("✓ Tous les compteurs sont déjà cohérents — rien à faire.");
  } else {
    console.log(`✓ ${corrections} compteur(s) remis à la vérité du registre.`);
  }
  console.log(
    "\nRappel : une vue = la carte reste affichée 1 seconde, une seule fois\n" +
      "par personne et par post (les visiteurs anonymes ne sont pas comptés)."
  );
}

main()
  .catch((erreur) => {
    console.error("Erreur du script :", erreur);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
