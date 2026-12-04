// ⚡(v2.2) — fichier utilitaire ajouté : inspection rapide de la BDD de
// dev (bun run scripts/check-db.ts) — compte les lignes de chaque table.
// Vérification rapide de la base de dev : compte les lignes de chaque table.
import { PrismaClient } from "../src/generated/prisma";

const db = new PrismaClient();

async function main() {
  const [utilisateurs, posts, likes, commentaires, reposts, abonnements, medias] =
    await Promise.all([
      db.utilisateur.count(),
      db.post.count(),
      db.like.count(),
      db.commentaire.count(),
      db.repost.count(),
      db.abonnement.count(),
      db.media.count(),
    ]);

  console.table({
    Utilisateur: utilisateurs,
    Post: posts,
    Like: likes,
    Commentaire: commentaires,
    Repost: reposts,
    Abonnement: abonnements,
    Media: medias,
  });

  // Les citations (posts avec citePostId rempli)
  const citations = await db.post.count({ where: { citePostId: { not: null } } });
  console.log(`Citations (repost avec texte) : ${citations}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
