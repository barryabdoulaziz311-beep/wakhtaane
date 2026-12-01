// ============================================================================
//  LIB : constantes — valeurs partagées SANS dépendance serveur
// ----------------------------------------------------------------------------
//  ⚠️ POURQUOI CE FICHIER ?
//  Le middleware (src/proxy.ts) tourne sur le runtime EDGE : pas de Prisma,
//  pas de next/headers, pas de bcrypt. Avant, il importait NOM_COOKIE_AUTH
//  depuis @/lib/auth — et du coup PRISMA + next/headers étaient tirés dans
//  le bundle Edge → build cassé (ou plantage au premier appel).
//
//  RÈGLE : les constantes partagées entre Edge et Node vivent dans un module
//  NEUTRE comme celui-ci. @/lib/auth ré-exporte NOM_COOKIE_AUTH pour ne pas
//  casser les imports existants ; le middleware importe UNIQUEMENT ici.
// ============================================================================

// Nom du cookie qui contient le JWT. Préfixé par `wakhtane_` pour éviter
// les collisions avec d'autres apps sur le même domaine.
export const NOM_COOKIE_AUTH = "wakhtane_token";
