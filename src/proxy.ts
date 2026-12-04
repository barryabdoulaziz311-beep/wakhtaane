// ============================================================================
//  MIDDLEWARE — Protection des routes
// ----------------------------------------------------------------------------
//  Le middleware s'exécute AVANT chaque requête, côté serveur Edge.
//  On l'utilise pour protéger les routes qui nécessitent un utilisateur
//  connecté (le feed, plus tard le profil...) et rediriger vers /connexion
//  si l'utilisateur n'est pas authentifié.
//
//  ⚙️  Comment ça marche :
//      1. Next.js intercepte la requête
//      2. Le middleware lit le cookie JWT
//      3. Si la route est protégée et pas de JWT → redirect /connexion
//      4. Sinon → on laisse passer (next())
//
//  ⚠️  Le middleware tourne sur le runtime Edge (pas de Prisma ici, pas de
//      bcrypt). On se contente de vérifier la PRÉSENCE du JWT, pas sa
//      validité (ça, c'est fait dans les API/routes elles-mêmes).
//
//  Règles :
//   - Routes protégées (/) → redirige vers /connexion si non connecté
//   - Routes invités (/connexion, /inscription) → redirige vers / si connecté
//   - Routes publiques (/profil/*, /post/*) → accessibles à tous
// ============================================================================

// 🛠 CORRIGÉ : le middleware importait NOM_COOKIE_AUTH depuis @/lib/auth,
//    ce qui embarquait Prisma + next/headers dans le runtime EDGE (interdit !).
//    La constante vit désormais dans @/lib/constantes (module neutre,
//    importable partout : Edge, Node, client).
import { NextResponse, type NextRequest } from "next/server";
import { NOM_COOKIE_AUTH } from "@/lib/constantes";

// Routes qui NÉCESSITENT un utilisateur connecté
// ⚡(v2.13) — /notifications : les notifications sont PERSONNELLES, la page
// exige donc une connexion (la cloche n'est de toute façon visible que
// connecté — la protection est la ceinture, la cloche les bretelles).
const ROUTES_PROTEGEES = ["/", "/notifications"];

// Routes accessibles UNIQUEMENT aux utilisateurs NON connectés
// (pourquoi rester sur /connexion si on est déjà connecté ?)
const ROUTES_INVITES = ["/connexion", "/inscription"];

// Routes PUBLIQUES (accessibles connecté ou non)
// On vérifie si le chemin COMMENCE par un de ces préfixes
// ⚡ v2.2 : on a ajouté /a-propos, /mentions-legales, /politique-confidentialite, /cgu, /cgv, /faq
const PREFIXES_PUBLICS = ["/profil/", "/post/", "/a-propos", "/mentions-legales", "/politique-confidentialite", "/cgu", "/cgv", "/faq"];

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
    // On mémorise où l'utilisateur voulait aller, pour y revenir après login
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

// ============================================================================
//  CONFIG MATCHER
// ----------------------------------------------------------------------------
//  On indique à Next.js sur quels chemins le middleware doit s'exécuter.
//  - `((?!.+\\.[\\w]+$).*)?`  → exclut les fichiers statiques (.js, .css, .png...)
//  - On exclut aussi /api/* (les API gèrent leur propre auth)
//  - On exclut _next/* (internes Next.js)
// ============================================================================
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|logo.svg|uploads).*)"],
};
