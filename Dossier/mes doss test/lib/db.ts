// ============================================================================
//  LIB : client Prisma partagé — src/lib/db.ts
// ----------------------------------------------------------------------------
//  Rôle : instancier UNE seule fois le client Prisma et le partager à toute
//         l'application (évite d'épuiser les connexions en dev avec le
//         hot-reload de Next.js, qui recharge les modules à chaque édition).
//
//  Nouveauté (réparation portabilité) : l'URL SQLite est maintenant calculée
//  comme un chemin ABSOLU au démarrage. Pourquoi ? Prisma résout tout seul
//  les chemins `file:` RELATIFS de DATABASE_URL par rapport à l'emplacement
//  du client GÉNÉRÉ (src/generated/prisma/), pas par rapport à la racine du
//  projet : un .env relatif marchait sur une machine et pas sur une autre.
//  Avec ce calcul, le projet est portable — décompresser le zip n'importe où,
//  puis `bun run db:push` et `bun run dev`, ça démarre.
// ============================================================================

import { PrismaClient } from '@/generated/prisma'
import path from 'path'

/**
 * Calcule l'URL réelle de la source de données, résolue au démarrage :
 * - en production (PostgreSQL) : DATABASE_URL est renvoyée telle quelle ;
 * - en dev (SQLite) : on reconstruit un chemin ABSOLU vers `db/custom.db`
 *   à partir de la racine du projet (process.cwd() quand on lance
 *   `bun run dev` depuis la racine, ce que Next.js exige de toute façon).
 */
function urlBaseDonnees(): string {
  const urlEnv = process.env.DATABASE_URL

  // 1) Production : URL PostgreSQL (ou autre SGBD) → telle quelle
  if (urlEnv && !urlEnv.startsWith('file:')) {
    return urlEnv
  }

  // 2) Dev : chemin SQLite DÉJÀ absolu (ex. file:/home/…/custom.db) → respecté
  if (urlEnv && (/^file:\//.test(urlEnv) || /^file:[A-Za-z]:[\\/]/.test(urlEnv))) {
    return urlEnv
  }

  // 3) Dev : chemin relatif (file:../db/custom.db) ou absent → on calcule
  //    nous-mêmes le chemin absolu, indépendamment de l'emplacement du
  //    client généré. Les antislashs Windows sont normalisés en slashs.
  const chemin = path
    .join(process.cwd(), 'db', 'custom.db')
    .replace(/\\/g, '/')
  return `file:${chemin}`
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

const databaseUrl = urlBaseDonnees()
process.env.DATABASE_URL = databaseUrl

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
