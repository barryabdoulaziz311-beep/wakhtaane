// ============================================================================
//  LIB : auth — utilitaires d'authentification (JWT + bcrypt + cookies)
// ----------------------------------------------------------------------------
//  Ce fichier centralise toute la logique d'auth :
//    - hashMotDePasse()       : hacher un mot de passe (avant stockage BDD)
//    - verifierMotDePasse()   : comparer un mot de passe clair avec son hash
//    - creerJeton()           : créer un JWT signé pour un utilisateur
//    - verifierJeton()        : vérifier un JWT et récupérer son payload
//    - definirCookieAuth()    : poser le cookie httpOnly contenant le JWT
//    - supprimerCookieAuth()  : détruire ce cookie (déconnexion)
//    - obtenirUtilisateurCourant() : lire le JWT depuis les cookies et
//                                    retourner l'utilisateur Prisma correspondant
//
//  ⚠️  Ce fichier ne contient QUE des fonctions serveur (utilisées dans les
//      API routes et les Server Components). Pas de "use client".
// ============================================================================

import bcrypt from "bcryptjs";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { NOM_COOKIE_AUTH as NOM_COOKIE_AUTH_PARTAGE } from "@/lib/constantes";

// ============================================================================
//  CONSTANTES
// ============================================================================

// Le nom du cookie vient du module neutre @/lib/constantes (utilisable aussi
// par le middleware Edge — voir le commentaire là-bas). On le ré-exporte
// ici pour que tous les imports existants continuent de fonctionner.
export const NOM_COOKIE_AUTH = NOM_COOKIE_AUTH_PARTAGE;

// Durée de vie du cookie en secondes (7 jours). Doit correspondre à JWT_EXPIRES_IN.
const DUREE_COOKIE_SECONDES = 7 * 24 * 60 * 60; // 604800 s

// ============================================================================
//  1. MOTS DE PASSE (bcrypt)
// ----------------------------------------------------------------------------
//  On ne stocke JAMAIS les mots de passe en clair. On les « hache » avec
//  bcrypt, qui ajoute un sel aléatoire et est volontairement lent pour
//  résister aux attaques par force brute.
//
//  bcrypt.hash(motDePasse, 10) → renvoie une chaîne comme
//  "$2a$10$N9qo8uLOickgx2ZMRZoMy...". Le "10" est le coût (rounds) :
//  plus c'est élevé, plus c'est lent et sûr. 10 est un bon compromis.
// ============================================================================

/**
 * Hache un mot de passe en clair avec bcrypt.
 * @param motDePasseClair - le mot de passe tel que tapé par l'utilisateur
 * @returns le hash à stocker en BDD
 */
export async function hashMotDePasse(motDePasseClair: string): Promise<string> {
  return bcrypt.hash(motDePasseClair, 10);
}

/**
 * Compare un mot de passe en clair avec un hash bcrypt stocké.
 * @param motDePasseClair - ce que l'utilisateur a tapé
 * @param hashStocke - ce qui est en BDD
 * @returns true si le mot de passe est correct, false sinon
 */
export async function verifierMotDePasse(
  motDePasseClair: string,
  hashStocke: string
): Promise<boolean> {
  return bcrypt.compare(motDePasseClair, hashStocke);
}

// ============================================================================
//  2. JWT (JSON Web Tokens)
// ----------------------------------------------------------------------------
//  Un JWT est un « reçu » signé que le serveur donne au client après login.
//  Il contient : { idUtilisateur, pseudo, exp } et est signé avec JWT_SECRET.
//
//  Le client le renvoie à chaque requête (via le cookie). Le serveur vérifie
//  la signature : si elle est valide, le JWT n'a pas été falsifié → on peut
//  faire confiance au `idUtilisateur` qu'il contient.
//
//  Structure d'un JWT : xxxxx.yyyyy.zzzzz
//    - xxxxx = header (algorithme)
//    - yyyyy = payload (nos données, EN CLAIR mais signées)
//    - zzzzz = signature (empêche la falsification)
//
//  ⚠️  Le payload n'est PAS chiffré : ne JAMAIS y mettre de données sensibles
//      (mot de passe, etc.). Juste un identifiant.
// ============================================================================

// Type du payload qu'on met dans le JWT
interface ChargeUtileJeton {
  idUtilisateur: string;
  pseudo: string;
}

/**
 * Crée un JWT signé pour un utilisateur donné.
 */
export function creerJeton( utilisateur: {id: string; pseudo: string} ): string {
  const cle = process.env.JWT_SECRET;
  if (!cle) {
    throw new Error("[Wakhtâane] JWT_SECRET manquant dans les variables d'environnement");
  }

  // Note typage : @types/jsonwebtoken v9 veut expiresIn du type
  // `number | StringValue` (StringValue = chaîne "7d", "1h"… validée par le
  // paquet « ms »). Notre valeur venant de l'environnement est un `string`
  // générique : on transtype via le type officiel des options de sign().
  const dureeExpiration = (process.env.JWT_EXPIRES_IN ?? "7d") as jwt.SignOptions["expiresIn"];

  // jwt.sign(payload, secret, options) → renvoie le JWT sous forme de string
  return jwt.sign(
    {idUtilisateur: utilisateur.id, pseudo: utilisateur.pseudo} satisfies ChargeUtileJeton,
    cle,
    {expiresIn: dureeExpiration}
  );
}

/**
 * Vérifie un JWT et renvoie son payload si valide.
 * @returns le payload (idUtilisateur, pseudo) OU null si invalide/expiré
 */
export function verifierJeton(jeton: string): ChargeUtileJeton | null {
  const cle = process.env.JWT_SECRET;
  if (!cle) return null
    
  try {
    const payload = jwt.verify(jeton, cle) as JwtPayload & ChargeUtileJeton;
    return { idUtilisateur: payload.idUtilisateur, pseudo: payload.pseudo };
  } catch {
    // jeton invalide, expiré, ou falsifié → on ignore silencieusement
    return null;
  }
}

// ============================================================================
//  3. COOKIES httpOnly
// ----------------------------------------------------------------------------
//  On stocke le JWT dans un cookie httpOnly. Pourquoi ?
//    - httpOnly  → le JavaScript du navigateur NE PEUT PAS le lire
//                  (protection contre les attaques XSS : même si un script
//                  malveillant s'exécute, il ne peut pas voler le JWT)
//    - secure    → envoyé uniquement en HTTPS (en production)
//    - sameSite  → protection contre les attaques CSRF
//    - path=/    → valide pour tout le site
// ============================================================================

/**
 * Pose le cookie d'auth sur la réponse (après login ou inscription réussis).
 * À appeler dans une API route ou un Server Action.
 */
export async function definirCookieAuth(reponse: Response, jeton: string): Promise<void> {
  // On construit le cookie manuellement pour avoir le contrôle total.
  // En alternative, on pourrait utiliser l'API `cookies()` de Next.js,
  // mais passer par les headers de la réponse est plus explicite pédagogiquement.
  reponse.headers.append(
    "Set-Cookie",
    [
      `${NOM_COOKIE_AUTH}=${jeton}`,
      "HttpOnly",                           //inaccessible au JS du navigateur
      "Secure",                            //HTTPS uniquement (sera ignoré en http://localhost)
      "SameSite=Lax",                     // protection CSRF
      `Max-Age=${DUREE_COOKIE_SECONDES}`, //durée de vie
      "Path=/",                          // valide pour tout le site
    ].join("; ")
  );
}

/**
 * Détruit le cookie d'auth (déconnexion).
 * Pour « détruire » un cookie, on le renvoie avec Max-Age=0 :
 * le navigateur le supprime immédiatement.
 */
export async function supprimerCookieAuth(reponse: Response): Promise<void> {
  reponse.headers.append(
    "Set-Cookie",
    [
      `${NOM_COOKIE_AUTH}=`,
      "HttpOnly",
      "Secure",
      "SameSite=Lax",
      "Max-Age=0", // ← c'est ça qui dit « supprime ce cookie »
      "Path=/",
    ].join("; ")
  );
}

// ============================================================================
//  4. UTILISATEUR COURANT
// ----------------------------------------------------------------------------
//  Fonction utilitaire utilisée partout où on a besoin de « qui est connecté ? »
//  (dans les API routes protégées et les Server Components).
// ============================================================================

/**
 * Lit le JWT DEPUIS les cookies de la requête courante et renvoie
 * l'utilisateur Prisma correspondant, SANS le mot de passe.
 *
 * @returns l'utilisateur courant ou null si non connecté / JWT invalide
 */
export async function obtenirUtilisateurCourant() {
  //next/headers → cookies() donne accès aux cookies de la requête courante
  const stockeur = await cookies()
  const jeton = stockeur.get(NOM_COOKIE_AUTH)?.value;

  // Pas de jeton → pas connecté
  if (!jeton) return null;

  // Vérifier la signature et l'expiration du JWT
  const payload = verifierJeton(jeton)
  if (!payload) return null;

  //Charge l'utilisateur depuis la BDD (on exclut le motDePasse avec select)
  const utilisateur = await db.utilisateur.findUnique({
    where: { id: payload.idUtilisateur },
    select: {
        id: true,
      email: true,
      pseudo: true,
      prenoms: true,
      nom: true,
      imageProfil: true,
      couleur: true,
      initiales: true,
      bio: true,
      createdAt: true,
      // ⚠️ motDePasse : JAMAIS sélectionné
    },
  });

  return utilisateur;
}