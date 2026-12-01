// ============================================================================
//  PROXY — Protection des routes (anciennement "middleware" dans Next.js 15)
// ----------------------------------------------------------------------------
//  Règles :
//   - Routes protégées (/) → redirige vers /connexion si non connecté
//   - Routes invités (/connexion, /inscription) → redirige vers / si connecté
//   - Routes publiques (/profil/*, /post/*) → accessibles à tous
// ============================================================================

import { NextResponse, type NextRequest } from "next/server";
import { NOM_COOKIE_AUTH } from "@/lib/auth";

// Routes qui NÉCESSITENT un utilisateur connecté
const ROUTES_PROTEGEES = ["/"];

// Routes accessibles UNIQUEMENT aux utilisateurs NON connectés
const ROUTES_INVITES = ["/connexion", "/inscription"];

// Routes PUBLIQUES (accessibles connecté ou non)
// On vérifie si le chemin COMMENCE par un de ces préfixes
const PREFIXES_PUBLICS = ["/profil/", "/post/"];

export function proxy(requete: NextRequest) {
  const chemin = requete.nextUrl.pathname;
  const jeton = requete.cookies.get(NOM_COOKIE_AUTH)?.value;

  const estConnecte = Boolean(jeton);
  const estProtege = ROUTES_PROTEGEES.includes(chemin);
  const estRouteInvite = ROUTES_INVITES.includes(chemin);
  const estPublic = PREFIXES_PUBLICS.some((prefix) => chemin.startsWith(prefix));

  // Cas 1 : route protégée sans connexion → rediriger vers /connexion
  if (estProtege && !estConnecte) {
    const url = new URL("/connexion", requete.url);
    url.searchParams.set("suivant", chemin);
    return NextResponse.redirect(url);
  }

  // Cas 2 : déjà connecté mais sur /connexion ou /inscription → rediriger vers /
  if (estRouteInvite && estConnecte) {
    return NextResponse.redirect(new URL("/", requete.url));
  }

  // Cas 3 : route publique → laisse passer (connecté ou non)
  // Cas 4 : tout va bien → laisse passer
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|logo.svg|uploads).*)"],
};
