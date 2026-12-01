// ============================================================================
//  PAGE : /a-propos — présentation publique de Wakhtâane
// ----------------------------------------------------------------------------
//  ⚡(v2.3) — fichier AJOUTÉ : version corrigée + commentée de l'exercice 1.
//      (La première version était fonctionnelle mais mélangeait couleurs en
//      dur, images manquantes et un en-tête qui défilait avec la page.)
//
//  ⚙️  MÉCANIQUE NEXT.JS à connaître (c'est la question de l'énoncé) :
//      Cette page est PUBLIQUE — pas de connexion requise. Pourquoi ?
//      Regarde src/proxy.ts (le middleware) : il intercepte chaque requête et
//      applique 3 listes :
//        ROUTES_PROTEGEES = ["/"]              → le fil exige d'être connecté
//        ROUTES_INVITES   = ["/connexion", "/inscription"]
//        PREFIXES_PUBLICS = ["/profil/", "/post/", "/a-propos/"]
//      Une route qui n'est dans AUCUNE liste (comme /a-propos avant v2.3)
//      « tombe au bout » du middleware et passe quand même — mais on l'a
//      déclarée explicitement dans PREFIXES_PUBLICS pour que l'intention
//      soit écrite noir sur blanc (et survives aux relectures du fichier).
//      Donc : connecté ou pas, /a-propos s'affiche.
//
//  📐  GRILLE DE LECTURE DE LA PAGE (les « boîtes » empilées) :
//   ┌─────────────────────────────────────────┐
//   │ EN-TÊTE — sticky (reste collé au scroll) │
//   ├─────────────────────────────────────────┤
//   │ HERO — texte à gauche, visuel à droite   │  ← 2 colonnes sur écran
//   │         + boutons Connexion/Inscription   │    large, 1 colonne mobile
//   ├─────────────────────────────────────────┤
//   │ 4 CARTES — ce que Wakhtâane t'offre     │  ← grille auto-réponsive
//   ├─────────────────────────────────────────┤
//   │ PIED — © + réseaux sociaux (mt-auto)     │  ← collé en bas de l'écran
//   └─────────────────────────────────────────┘
//
//  ⚠️  PAS de "use client" ici : rien n'est interactif. Cette page est un
//      Server Component → Next.js n'envoie AUCUN JavaScript pour elle au
//      navigateur (juste du HTML statique). Les imports de composants
//      clients (BoutonTheme) restent autorisés : ils deviennent des
//      « frontières client », seuls à embarquer du JS.
// ============================================================================

import type { Metadata } from "next";
import Link from "next/link";
import { Bell, Mic, Radio, Share2, Users } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { BoutonTheme } from "@/components/layout/bouton-theme";
import { Button } from "@/components/ui/button";

// ─── Icônes « marques » (Facebook / X / Instagram) ──────────────────────
// lucide-react a RETIRÉ les icônes de marques (décision upstream) → on les
// redessine ici en SVG inline, même style que lucide (stroke fin, coins
// ronds) pour rester cohérent. Chaque icône reçoit currentColor → elle
// hérite de la couleur du texte (hover compris), et className passe la
// taille. Une icône = un petit composant : aucune image à charger.

function IconeFacebook({ className }: {className?: string}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function IconeX({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Le logo de X EST un « X » — deux diagonales croisées suffisent. */}
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  );
}

function IconeInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

// Métadonnées de la page (onglet du navigateur + SEO). Chaque page peut
// déclarer les siennes — le layout racine fournit celles par défaut.
export const metadata: Metadata = {
  title: "À propos — Wakhtâane",
  description:
    "Découvre Wakhtâane, le réseau de microblogging en wolof et en français : publications, images, commentaires et abonnements.",
};

// ============================================================================
//  LES CARTES « CE QUE WAKHTÂANE T'OFFRE » — les données AVANT le rendu
// ----------------------------------------------------------------------------
//  Pourquoi un tableau ? Séparer les DONNÉES du RENDU : si tu veux changer
//  un titre ou une icône, tu touches UNE ligne de données, pas le JSX.
//  C'est le pattern à retenir pour toute liste qui se ressemble.
//  (Note : `icon: Share2` — on stocke le COMPOSANT d'icône lui-même, pas
//  une chaîne : le JSX peut alors faire <carte.icon /> directement.)
// ============================================================================
const CARTES = [
  {
    icon: Share2,
    titre: "Partage tes idées",
    texte: "Rédige en 500 caractères, illustre avec jusqu'à 4 images par publication.",
    accent: "text-primary bg-primary/10", // teal
  },
  {
    icon: Users,
    titre: "Rejoins la communauté",
    texte: "Suis les profils qui t'intéressent et retrouve leurs publications dans ton fil.",
    accent: "text-amber-500 bg-amber-500/10", // ambre (le 2e ton du logo)
  },
  {
    icon: Bell,
    titre: "Reste informé",
    texte: "Commentaires en fils de discussion, réactions, repartages : chaque échange reste à portée de clic.",
    accent: "text-primary bg-primary/10",
  },
  {
    icon: Mic,
    titre: "Exprime-toi librement",
    texte: "Ton espace, ton ton, ton rythme — en français comme en wolof.",
    accent: "text-amber-500 bg-amber-500/10",
  },
] as const;

export default function Apropos() {
  return (
    // ── La « coquille » de la page ─────────────────────────────────────────
    //
    // min-h-screen      : occupe AU MOINS toute la hauteur de l'écran
    //                      (la page peut être plus longue, jamais plus courte)
    // flex flex-col     : les enfants (header / sections / footer) s'empilent
    //                      en colonne FLEXIBLE → le footer avec mt-auto peut
    //                      se coller en BAS même si le contenu est court
    // bg-gradient-to-b  : dégradé VERTICAL (to-b = vers le bas) du fond de
    //                      l'app vers une pointe de secondary (teal très clair
    //                      en mode clair / bleu nuit en sombre) — même identité
    //                      que la page /connexion, d'où la cohérence.
    // from-background to-secondary/30 : les DEUX couleurs viennent des TOKENS
    //                      du thème → le dégradé s'adapte clair/sombre tout seul.

    <main className="min-h-screen flex flex-col bg-linear-to-b from-background to-secondary/30"> {/* min-h-screen : prend toute la largeur */}

      {/* =====================================================================
          EN-TÊTE — STICKY : la demande phare de la correction
          =====================================================================
          sticky top-0  : position: sticky — l'élément défile NORMALEMENT tant
                          qu'il est visible, puis se COLLE au bord haut dès
                          qu'il atteindrait de sortir. top-0 = sa ligne
                          d'accroche est le haut de l'écran (0px du bord).
                          (≠ fixed, qui l'arrache au flux dès le départ et
                          laisse un « trou » ; ≠ static, qui défile avec tout)
          z-40          : z-index 40 → passe DEVANT le contenu qui défile
                          dessous. Sans ça, les images passeraient SUR la barre
                          (le z-index ordonne les calques ; BarreHaute utilise
                          aussi z-40 dans l'app — même référence.)
          border-b      : fine ligne SOUS la barre pour la détacher du contenu
          bg-background/80 + backdrop-blur : LE duo « verre dépoli » :
                          fond à 80 % d'opacité (le /80 de la couleur) + flou
                          du contenu qui glisse derrière → on lit ce qui passe
                          dessous sans que ça gêne. Copié de BarreHaute pour
                          que TOUTE l'app ait le même effet.
          ===================================================================== */}

      {/* En-tête */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80px-4 py-3 flex items-center justify-between"> {/*  backdrop-blur = flue et transparence */}
        {/* Conteneur interne : hauteur fixe (h-14 = 56px, comme BarreHaute)
            + la technique du « rail central » → voir le hero juste après */}
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo taille="sm" />
          <BoutonTheme />
        </div>
      </header>

      {/* =====================================================================
          HERO — texte + boutons à gauche, visuel à droite
          ===================================================================== */}
      <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 md:py-16">
        {/* LA GRID (et pourquoi pas flex comme dans la 1re version) :
            Une seule classe fait tout : `md:grid-cols-2` = 1 colonne sur
            mobile (donc empilement vertical naturel), 2 colonnes dès 768px.
            L'ancienne version (`flex ... space-x-10`) restait TOUJOURS en
            ligne → sur téléphone, image et texte se partageaient ~10 pixels
            de large chacun. C'est LE réflexe : rangées qui s'empilent = grid
            + préfixe responsive ; une rangée qui ne s'empile jamais = flex.
            items-center : les colonnes s'alignent au CENTRE vertical quand
            elles ont des hauteurs différentes (ici : texte + visuel).
            gap-10       : gouttière (2.5rem) qui sépare les deux colonnes. */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* ---------- Colonne texte ---------- */}
          <div className="flex flex-col items-start gap-5">
            {/* « Eyebrow » : mini-étiquette au-dessus du titre. uppercase +
                tracking-widest = lettres capitales ESPACÉES, effet éditorial
                sobre ; text-primary = teal du thème. */}
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Notre histoire
            </p>

            {/* Titre : text-3xl → 30px, md:text-4xl → 36px sur écran moyen+
                (les tailles de texte se boosting en responsive aussi !)
                font-bold, tracking-tight (lettrage resserré = look moderne),
                et une balise H1 : UNE seule par page, c'est elle que les
                moteurs lisent comme titre principal. */}
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                L&apos;actualité du moment, partagée simplement.
              </h1>
              {/* Paragraphes : leading-relaxed (interligne aéré ~1.6 →
                confort de lecture en écran) ; text-muted-foreground = gris
                doux DU THÈME (contraste AAA en clair comme en sombre, sans
                jamais coder une valeur en dur). max-w-prose → largeur max
                optimale pour lire (~65 caractères par ligne) même quand la
                colonne est très large. */}
            <p className="max-w-prose leading-relaxed text-muted-foreground">
              Wakhtâane — « l&apos;heure, le moment » en wolof — est un réseau de
              microblogging pensé pour partager rapidement ce qui compte : une
              pensée, une photo, une actualité. Tes publications partent au fil,
              tes échanges restent les tiens.
            </p>
            <p className="max-w-prose leading-relaxed text-muted-foreground">
              Jusqu&apos;à 500 caractères et 4 images par publication, des
              commentaires en fils de discussion, des réactions en un clic —
              dans une interface sobre, aussi à l&apos;aise en clair qu&apos;en sombre.
            </p>

            {/* Signature : petite ligne d'équipe. font-medium = graisse
                intermédiaire entre normal et bold. */}
            <p className="font-medium text-primary">— L&apos;équipe Wakhtâane</p>

            {/* ---------- Boutons Connexion / Inscription ----------
                Pourquoi ce look plutôt que l'ancien ?
                • AVANT : bg-emerald-700 en dur → un vert qui n'est PAS notre
                  teal (#0d9488), et figé : il ne s'adapte pas au mode sombre,
                  il détonne avec le reste de l'app.
                • MAINTENANT : les TOKENS du thème (bg-primary → teal en clair,
                  teal clair en sombre) → toujours en harmonie, zéro entretien.
                asChild (Radix) : Button fabrique son <button>, mais on veut
                un LIEN navigable → on lui passe NOTRE élément, il lui prête
                son style. size="lg" : bouton haut et confortable au clic.
                Ordre : Inscription en premier et en style plein — sur une
                page publique de découverte, l'action « naturelle » c'est de
                rejoindre ; la connexion est l'alternative (outline). */}
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="rounded-full px-8 font-bold">
                <Link href="/inscription">Créer mon compte</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 font-bold">
                <Link href="/connexion">Se connecter</Link>
              </Button>
            </div>
            {/* Petit rappel discret pour les membres : muted, taille xs. */}
            <p className="text-xs text-muted-foreground">
              Déjà membre ? Ta session t&apos;attend — connecte-toi et retrouve ton fil.
            </p>
          </div>
          {/* ---------- Colonne visuelle — 100 % CSS, zéro fichier image ----
              L'ancienne version pointait /icones/connexion-mondiale.png…
              qui n'existe pas dans le projet (page blanche garantie).
              Plutôt qu'une image à retrouver/déplacer, un visuel DECOUILT
              par CSS : il suit le thème, se redessine net à toute taille,
              ne pèse aucun octet. C'est aussi le look « gradient » du logo.

              aspect-[4/3]        : ratio figé largeur:hauteur → la boîte
                                    garde des proportions stables AVANT que
                                    l'image débarque (aucun « saut » de mise
                                    en page en attendant)
              overflow-hidden     : tout ce qui dépasse des coins arrondis
                                    est rogné (les pastilles flottantes
                                    débordent volontairement, ça les découpe
                                    proprement)
              bg-linear-to-br     : dégradé vers le coin bas-droit (br =
                                    bottom-right) du teal vers l'ambre —
                                    exactement le dégradé du logo, en grand. */}
          <div className="relative hidden aspect-4/3 overflow-hidden rounded-3xl border border-border bg-linear-to-br from-primary to-amber-500 shadow-xl md:block">
            {/* shadow-xl : ombre large et douce → « soulève » le panneau
                du fond. Le duo ombre/bordure donne de la profondeur sans
                tricher avec des couleurs en dur. */}

            {/* Icône Radio (celle du logo, en très grand) posée AU CENTRE :
                absolute inset-0 = occupe tout le panneau ; flex items-center
                justify-center = la technique de centrage universelle (une
                boîte flexible, deux axes centrés). Le grand cercle blanc
                translucide (bg-white/20 = blanc à 20 %) « porte » l'icône. */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-32 items-center justify-center rounded-full bg-white/20 text-white shadow-inner backdrop-blur-sm">
                  {/* Radio : l'icône du Logo (importée de lucide-react comme)
                        partout dans l'app - pas de SVG réécrit à la main). */}
                  <Radio className="h-14 w-14" aria-hidden="true" />
                  <span className="sr-only">Icône radio de wakhtâane</span>
                </div>
              </div>

              {/* Deux « pastilles » flottantes = les vraies limites de l'app.
              absolute + top/right/left : positionnées aux coins, PAR RAPPORT
              au panneau (qui est relative — sinon ce serait la PAGE entière).
              hover:-translate-y-1 : au survol, la pastille MONTE de 4px :
              translate bouge l'élément SANS toucher sa place dans le flux
              (personne ne bouge autour de lui). -translate-y = vers le haut,
              -translate-x = vers la gauche ; transition-all duration-300 =
              la montée s'étale sur 300 ms, fluide. C'est la translate « Y »
              demandée au hover — même recette que les cartes plus bas. */}
              <div className="absolute right-4 top-4 rounded-full bg-black/25 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1">
                500 carractères / publication
              </div>
              <div className="absolute bottom-4 left-4 rounded-full bg-black/25 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1">
                4 images par publication
              </div>
          </div>
        </div>
       </section>

       {/* =====================================================================
          LES 4 CARTES — mêmes données, 4 rendus identiques (voir CARTES en
          haut) : le JSX boucle, tu ne copies jamais 4 blocs à la main.
          ===================================================================== */}
      <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
        {/* La grille auto-magique : 1 colonne mobile → 2 (sm: 640px) → 4
            colonnes (lg: 1024px). Chaque carte prend une cellule égale —
            responsive sans media queries CSS à écrire (Tailwind les a écrites
            pour nous). gap-6 : gouttière 24px en 2 dimensions. */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARTES.map((carte) => (
            // ── UNE carte ──────────────────────────────────────────────
            // bg-card : le FOND À CARTE du thème — blanc pur en clair,
            //   gris-bleu SURÉLEVÉ en sombre (plus clair que le fond de page
            //   → la carte « flotte » et ressort, exactement la demande
            //   « qu'elles apparaissent plus / plus mises en valeur » ;
            //   l'ancien bg-background/50 se confondait avec le fond en mode
            //   sombre). C'est POUR ÇA que les tokens existent : chaque mode
            //   définit sa valeur de --card.
            // border border-border : contour discret, même en sombre (les
            //   bordures y sont semi-transparentes blanches).
            // rounded-2xl : coins 16px — plus rond que la moyenne = ton
            //   amical de l'app.
            // p-6 : padding interne uniforme (24px) → l'air ne « colle » pas.
            // ÉLEVATION AU SURVOL (le trio à retenir) :
            //   hover:-translate-y-1.5  → la carte MONTE de 6px (elle se
            //     « soulève » de la table ; -translate-y-1 = 4px si tu veux
            //     plus subtil — l'échelle de spacing de Tailwind est
            //     indexée : 1 = 4px, 1.5 = 6px, 2 = 8px…)
            //   hover:shadow-lg        → ombre douce s'ajoute
            //   hover:border-primary/40→ la bordure TEINTE de teal (40 %
            //     d'opacité) : un indice de couleur au lieu d'un flash
            //   transition-all duration-300 → TOUTES ces transitions
            //     s'animent sur 300 ms (sans ça : changement à sec, frame par
            //     frame — très « parachute »)
            // group + group-hover: ... sur les enfants : le parent reçoit
            //   la classe `group`, ses enfants peuvent réagir à SON survol
            //   avec group-hover: — ici l'icône grandit (scale-110 = 110 %).
            <article key={carte.titre} className="group rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg">
              {/* Pastille de l'icône : mx-auto centre horizontalement (marge
                  auto à gauche+droite = le plat principal du centrage en
                  flux) ; h-12 w-12 = 48px ; accent défini par CARTE (teal ou
                  ambre → 2 tons qui alternent, ça rythme la rangée). */}
              <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${carte.accent} transition-transform duration-300 group-hover:scale-110`}>
                <carte.icon className="h-6 w-6" aria-hidden="true" />
              </div>

              {/* Titre + texte : hiérarchie par la TAILLE (lg vs sm) et la
                  COULEUR (foreground vs muted) — jamais en criant. */}
              <h3 className="text-xs font-semibold">{carte.titre}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================================
          PIED DE PAGE — collé en bas grâce à mt-auto
          =====================================================================
          mt-auto : pousse la marge AUTOMATIQUE au maximum → dans une colonne
          flex (la coquille du <main>), le footer descend se coller au BAS
          de l'écran quand la page est courte. Sans ça : il flotte juste
          sous le contenu, laissant un vide disgracieux dessous.
          L'ancienne version avait aussi un piège : les liens sociaux en
          text-white hover:text-emerald-300 → INVISIBLES en mode clair (blanc
          sur fond clair). Muted-foreground → lisible partout, hover:text-
          primary → le teal du thème au survol. */}
      <footer className="mt-auto border-t border-border bg-background/50">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 py-8 sm:px-6 md:flex-row">
          {/* © : flex-wrap pour laisser couper proprement sur mobile,
              sm:text-left pour aligner quand la rangée s'installe. */}
          <p className="text-sm text-muted-foreground">
            © 2026 Wakhtâane — Tous droits réservés.
          </p>

          {/* Réseaux sociaux : icônes SVG inline (lucide ne fournit plus
              les marques — voir les composants plus haut). aria-label sur
              chaque lien : une icône seule n'a pas de texte lisible → on le
              déclare. */}
          <div className="flex items-center gap-5">
            <a
              href="#"
              aria-label="Facebook de Wakhtâane"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <IconeFacebook className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="X (Twitter) de Wakhtâane"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <IconeX className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="Instagram de Wakhtâane"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <IconeInstagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer> {/* footer */}

      <div className="flex-1 p-4">{/* flex-1 : prend tout l'espace restant */}
        {/* Logo et Nom de l'app centré et message de bienvenue*/}
        <div className="flex flex-col items-center justify-center text-center mx-auto">
          <Logo taille="lg" />
          <h1 className="text-2xl font-bold mt-4">Bienvenue sur Wakhtâane</h1>
        </div>

        {/* Presentation à gauche hero, et bouton lien vers la page connexion/inscription et à droite, une image representation en grand qui est dans le dossier icones */}
        <div className="flex mt-8 px-10 space-x-10">
          <div className="flex flex-col justify-center items-center">{/* Partie gauche */}
            <p className="text-lg max-w-2xl mb-4">
              Wakhtâane est une plateforme de microblogging qui te permet de partager tes pensées, tes idées et tes créations avec le monde entier. Rejoins notre communauté et commence à publier dès aujourd'hui !
            </p>
            <span className="text-center text-emerald-700 font-bold text-lg">Equipe Wakhtâane</span>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
              <a href="/connexion" className="font-bold px-6 py-3 bg-emerald-700 text-white rounded-full shadow hover:bg-emerald-700/90 transition-colors">
                Connexion
              </a>
              <a href="/inscription" className="font-bold px-6 py-3 bg-secondary text-primary rounded-full shadow hover:bg-secondary/90 transition-colors">
                Inscription
              </a>
            </div>
          </div>
          
          <div>{/* Partie droite */}
            <img src="/icones/connexion-mondiale.png" alt="Illustration de Wakhtâane" className="w-full max-w-md mt-8 sm:mt-0" />
          </div>
        </div>

      </div>

      <div className="px-10 p-10 mb-5 flex items-center justify-between">
        {/* 4 Cartes avec icônes et titres */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">

          <div className="flex flex-col items-center justify-center p-6 bg-background/50 rounded-lg shadow hover:shadow-md transition-shadow">
            <img src="/icones/lien-web.png" alt="Partage" className="w-12 h-12 mb-4" />
            <h3 className="text-lg font-semibold">Partage tes idées</h3>
          </div>
          <div className="flex flex-col items-center justify-center p-6 bg-background/50 rounded-lg shadow hover:shadow-md transition-shadow">
            <img src="/icones/la-diversite.png" alt="Communauté" className="w-12 h-12 mb-4" />
            <h3 className="text-lg font-semibold">Rejoins la communauté</h3>
          </div>
            <div className="flex flex-col items-center justify-center p-6 bg-background/50 rounded-lg shadow hover:shadow-md transition-shadow">
            <img src="/icones/poste.png" alt="Notifications" className="w-12 h-12 mb-4" />
            <h3 className="text-lg font-semibold">Reste informé</h3>
          </div>
          <div className="flex flex-col items-center justify-center p-6 bg-background/50 rounded-lg shadow hover:shadow-md transition-shadow translate-x-10">
            <img src="/icones/streaming.png" alt="Partage" className="w-12 h-12 mb-4" />
            <h3 className="text-lg font-semibold">Exprime-toi librement</h3>
          </div>
          
        </div>
      </div>

      {/* Pied de page et liens vers les réseaux sociaux */}
      <footer className="flex justify-between items-center bg-background/50 p-4 text-center">
        <p className="text-sm text-muted-foreground">&copy; 2024 Wakhtâane. Tous droits réservés.</p>
        <div className="flex justify-center space-x-4 mt-2">
          
          <a href="#" className="text-white hover:text-emerald-300">
            <span className="sr-only">Facebook</span>
            <img src="/icones/facebook.png" alt="Facebook" className="h-6 w-6" />
          </a>
          <a href="#" className="text-white hover:text-emerald-300">
            <span className="sr-only">Twitter</span>
            <img src="/icones/lettre-x (2).png" alt="Twitter" className="h-6 w-6" />
          </a>
          <a href="#" className="text-white hover:text-emerald-300">
            <span className="sr-only">Instagram</span>
            <img src="/icones/instagram.png" alt="Instagram" className="h-6 w-6" />
          </a>

        </div>
      </footer>
    </main>
  )
}
