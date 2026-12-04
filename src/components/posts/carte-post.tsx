// ============================================================================
//  COMPOSANT : CartePost
// ----------------------------------------------------------------------------
//  Affiche UN post dans le feed. Layout style X/Twitter :
//
//    [Avatar]  Prénom Nom @pseudo · 2h
//              Texte du post ici, sur plusieurs lignes si besoin.
//              [Image(s) si présentes — à venir]
//
//              💬 3    🔁 5    👍 12    👎 0    👁 142
//              (⚡v2.13.1 : le like est un POUCE LEVÉ, jumeau du 👎 —
//               avant lui, un cœur ❤️ ne formait pas de paire)
//
//
// ⚡(v interract 2.2)
//  Étape interactions — ce qui devient VRAI dans cette version :
//   - Like : branché sur /api/posts/[id]/aimer via le hook useAimerPost
//     (mise à jour optimiste + rollback + synchro serveur)
//   - Commentaire : le bouton ouvre la page de détail /post/[id], qui
//     contient la zone commentaires
//   - Repost : branché via ActionsRepost (menu Reposter / Citer)
//
// ⚡(v2.8)
//   - VUES : branchées sur /api/posts/[id]/vue via le hook
//     useEnregistrerVue — une vue est comptée quand la carte reste 1
//     seconde à l'écran (voir le hook pour toute la définition). Le
//     compteur affiché se met à jour tout seul après l'enregistrement.
//
//  🛠 BUG CORRIGÉ : ce composant importait obtenirUtilisateurCourant
//     depuis @/lib/auth. Or cette fonction lit les COOKIES du serveur
//     (next/headers) et touche Prisma : impossible à appeler depuis le
//     navigateur ! Importer @/lib/auth dans un composant client casse
//     même le build (code serveur dans le bundle navigateur).
//     RÈGLE : l'utilisateur connecté arrive en PROP depuis le Server
//     Component (page.tsx) → LayoutFeed → Feed → CartePost. Jamais de
//     fonction serveur dans un "use client".
//
// ============================================================================

// ⚡(v interract 2.2)
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThumbsUp, MessageCircle, BarChart3, Repeat2, ThumbsDown } from "lucide-react";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
import { GrilleMedias } from "@/components/posts/grille-medias";
import { toast } from "sonner";
import { MenuOptionsPost } from "@/components/posts/menu-options-post";
// ⚡(v2.13) — le hook qui gère les DEUX réactions (pouce levé + pouce bas)
import { useReactionPost } from "@/hooks/use-reaction-post";
// ⚡(v2.8) — le hook qui compte la vue quand la carte reste affichée
import { useEnregistrerVue } from "@/hooks/use-enregistrer-vue";
import { ActionsRepost } from "./menu-repost";


// ----------------------------------------------------------------------------
//  Utilitaire : formater la date en relatif (« il y a 5 min », « il y a 2 h »)
// ----------------------------------------------------------------------------
function formaterDateRelative(dateIso: string): string {
  const date = new Date(dateIso);
  const maintenant = new Date();
  const diffMs = maintenant.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHeure = Math.floor(diffMin / 60);
  const diffJour = Math.floor(diffHeure / 24);

  if (diffSec < 60) return "à l'instant";
  if (diffMin < 60) return `il y a ${diffMin} min`;
  if (diffHeure < 24) return `il y a ${diffHeure} h`;
  if (diffJour < 7) return `il y a ${diffJour} j`;
  //Au-delà d'une semaine : date classique
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: date.getFullYear() !== maintenant.getFullYear() ? "numeric" : undefined,
  });
}

interface CartePostProps {
  post: PostAvecAuteur;
  // L'utilisateur connecté, transmis par le parent (page serveur ou composant
  // client). null si visiteur non connecté (pages publiques /profil et /post).
  // ⚠️ Interdit d'appeler obtenirUtilisateurCourant() ici : c'est une fonction
  // SERVEUR (cookies + Prisma) et CartePost est un CLIENT Component.
  utilisateur: UtilisateurPublic | null;
}


export function CartePost({ post, utilisateur }: CartePostProps) {

  const auteur = post.auteur;
  const nomComplet = [auteur.prenoms, auteur.nom].filter(Boolean).join(" ") || auteur.pseudo;
  const couleurAvatar = auteur.couleur ?? "#0d9488";
  const router = useRouter();
  const urlProfil = `/profil/${auteur.pseudo}`;
  const urlPost = `/post/${post.id}`;

  // ⚡(v2.13)
  // ----- Réactions : tout l'état + la logique vivent dans useReactionPost -----
  // (le pouce levé ET le pouce bas — exclusifs l'un de l'autre, façon YouTube :
  //  cliquer l'un retire l'autre, initialisés depuis les données du serveur)
  const {
    aime, desaime, nbLikes, nbDesaimes,
    enCours: reactionEnCours,
    basculerAime, basculerDesaime,
  } = useReactionPost({
    postId: post.id,
    initialAime: post.aimeParMoi ?? false,
    initialDesaime: post.desaimeParMoi ?? false,
    initialNbLikes: post.nbLikes ?? 0,
    initialNbDesaimes: post.nbDesaimes ?? 0,
  });

  // ⚡(v2.8) — VUES : le hook observe CETTE carte (via refVue posé sur
  // l'<article> ci-dessous) ; après 1 seconde d'affichage il enregistre
  // la vue auprès de l'API et renvoie le compteur à jour.
  // activer: false quand personne n'est connecté → rien n'est compté.
  const { refVue, nbVues } = useEnregistrerVue({
    postId: post.id,
    nbVuesInitial: post.nbVues ?? 0,
    activer: utilisateur !== null,
  });

  /**
   * Navigue vers la page de détail du post.
   * Utilisée quand on clique sur le corps du post (texte/images).
   */
  function allerPost() {
    router.push(urlPost);
  }

  /**
   * Empêche le clic de se propager au parent.
   * À utiliser sur les éléments cliquables (avatar, nom, boutons d'action)
   * pour éviter que le clic déclenche aussi l'ouverture du post.
   */
  function stopperPropagation(e: React.MouseEvent) {
    e.stopPropagation();
  }

  return (
    <article ref={refVue} className="border-b border-border p-4 hover:bg-secondary/30 transition-colors"
      onClick={allerPost} //Ouvre la page détail
    >

      {/* ====================================================================
        ⚡(v2.10) — NOUVEAU LAYOUT « en-tête pleine largeur » (style Facebook,
        comme la page de détail /post/[id] qui utilisait déjà ce pattern) :

          AVANT (style X, 2 colonnes)        APRÈS (en-tête + dessous)
          [Avatar] [nom @pseudo · date]      [Avatar] [nom @pseudo · date] [⋮]
                    [texte]                  [texte — pleine largeur]
                    [image]                  [image — pleine largeur]
                    [actions]                [actions]

          Pourquoi : les images et les textes longs profitent de TOUTE la
          largeur de la carte (le feed Wakhtâane est un mix X/Facebook, et
          la cible est habituée à Facebook) ; et le rendu devient cohérent
          avec la page de détail du post.
         ==================================================================== */}

      {/* --- LIGNE 1 : l'identité (avatar + nom + @pseudo + date + menu) --- */}
      <div className="flex items-center gap-3">

        <Link href={urlProfil} onClick={stopperPropagation}
          aria-label={`Voir le profil de ${auteur.prenoms} ${auteur.nom}`}
          className="shrink-0" // shrink-0 : empêche l'avatar de rétrécir si le texte est trop long/Bon aussi pour le clic sur mobile, sinon on peut cliquer sur le pseudo et ça ouvre le post au lieu du profil
        >
          {/* Avatar de l'auteur (avec photo de profil si elle existe) */}
          <Avatar className="h-11 w-11 shrink-0">
            {auteur.imageProfil && (
              <AvatarImage src={auteur.imageProfil} alt={auteur.pseudo} />
            )}
            <AvatarFallback style={{ backgroundColor: couleurAvatar }} className="text-white font-medium">
              {auteur.initiales}
            </AvatarFallback>
          </Avatar>
        </Link>

        {/* Nom + @pseudo + date, sur UNE ligne (truncate protège le mobile) */}
        <div className="flex-1 min-w-0 flex items-center gap-1 text-sm">
          {/* Nom (cliquable -> profil) */}
          <Link href={urlProfil} onClick={stopperPropagation}
            className="font-semibold text-foreground hover:underline truncate"
          >
            {nomComplet}
          </Link>
          {/* @pseudo (cliquable -> profil) */}
          <Link href={urlProfil} onClick={stopperPropagation}
            className="text-muted-foreground hover:underline truncate"
          >
            @{auteur.pseudo}
          </Link>

          <span className="text-muted-foreground">·</span>

          <time dateTime={post.createdAt}
            className="text-muted-foreground hover:underline cursor-pointer whitespace-nowrap"
            title={new Date(post.createdAt).toLocaleString("fr-FR")}
            onClick={stopperPropagation}
          >
            {formaterDateRelative(post.createdAt)}
          </time>
        </div>

        {/* Menu « ... » à droite (supprimer son post si on en est l'auteur)
            ⚡(v2.12) — stopperPropagation sur l'enveloppe : le clic sur « ... »
            ne doit PAS ouvrir la page détail du post (le <article> parent a
            onClick={allerPost}). C'était la cause du bug « je supprime et
            je me retrouve sur une page Not Found » : le clic naviguait VERS
            la page détail pendant que le menu s'ouvrait, puis le post
            supprimé → page introuvable. */}
        <div className="shrink-0" onClick={stopperPropagation}>
          <MenuOptionsPost post={post} utilisateur={utilisateur} />
        </div>
      </div>

      {/* --- LIGNE 2 : le contenu du post — pleine largeur sous l'en-tête --- */}
      {/* whitespace-pre-wrap : conserve les retours à la ligne tapés par l'user */}
      {/* break-words : casse les mots très longs pour ne pas casser la mise en page */}
      {/* ⚡(v2.12) — mt-3 (au lieu de mt-1.5) : plus d'air entre la ligne
          d'identité (avatar + nom) et le contenu texte/images, la carte
          respire mieux (retour utilisateur v2.11). */}
      <div className="mt-3 text-[15px] leading-relaxed whitespace-pre-wrap wrap-break-word">
        {post.contenu}
      </div>

      {/* Affichage personnalisé selon le nb d'images (1, 2, 3, ou 4) */}
      {/* === Médias (grille d'images) — ⚡(v2.10) pleine largeur === */}
      {post.medias.length > 0 && (
        <div className="mt-3">
          <GrilleMedias medias={post.medias} />
        </div>
      )}

      {/* =======  ⚡(v2.0) — POST CITÉ (repost AVEC texte = citation) ===
          « Carte dans la carte » : bordure arrondie, avatar compact, texte
          du post d'origine. Cliquer dessus ouvre la page du post cité.
          citePost === null → le post d'origine a été supprimé depuis :
          on affiche l'habillage « publication indisponible » (grâce à
          onDelete: SetNull en BDD, la citation SURVIT). */}
      {post.citePost && (
        // Le post est cité (contient citePostId) ? on affiche le post cité en dessous.
        <Link href={`/post/${post.citePost.id}`} onClick={stopperPropagation} // ne pas ouvrir LE post courant aussi
          className="mt-3 block rounded-xl border border-border overflow-hidden hover:bg-secondary/40 transition-colors"
        > {/*// Carte cliquable "lien" */}
          <div className="p-3">
            {/* En-tête du post cité */}
            <div className="flex items-center gap-2 text-sm">
              <Avatar className="h-6 w-6">
                {post.citePost.auteur.imageProfil && (
                  <AvatarImage src={post.citePost.auteur.imageProfil} alt={post.citePost.auteur.pseudo} />
                )}

                <AvatarFallback style={{backgroundColor: post.citePost.auteur.couleur ?? "#0d9488"}}
                  className="text-[10px] text-white font-medium"
                >
                  {post.citePost.auteur.initiales}
                </AvatarFallback>
              </Avatar>
              <span className="font-semibold text-foreground truncate">
                {[post.citePost.auteur.prenoms, post.citePost.auteur.nom].filter(Boolean).join(" ") || post.citePost.auteur.pseudo}
              </span>
              <span className="text-muted-foreground truncate">@{post.citePost.auteur.pseudo}</span>
              <span className="text-muted-foreground">·</span>
              <time dateTime={post.citePost.createdAt} className="text-muted-foreground whitespace-nowrap">
                {formaterDateRelative(post.citePost.createdAt)}
              </time>
            </div>

            {/* Texte du post cité (tronqué pour rester compact) */}
            <p className="mt-1 text-[15px] leading-relaxed whitespace-pre-wrap wrap-break-word text-foreground/90 line-clamp-6">
              {post.citePost.contenu}
            </p>
          </div>

          {/* Médias éventuels du post cité (mini-grille) */}
          {post.citePost.medias.length > 0 && (
            <div className="px-3 pb-3">
              <GrilleMedias medias={post.citePost.medias} />
            </div>
          )}
        </Link>
      )}

      {/* Enveloppe de citation dont l'original a été supprimé */}
      {post.citePost === null && (
        <div className="mt-3 rounded-xl border border-border p-3 text-sm text-muted-foreground">
          Cette publication cite un post qui n&apos;existe plus.
        </div>
      )}


      {/* ====================================================================
          === ACTIONS : like, commentaire, repartager, vues ===
          --------------------------------------------------------------------
          PATTERN "group" DE TAILWIND — IMPORTANT À COMPRENDRE

          Problème : on veut qu'au survol, l'icône ET le texte changent
          de couleur, mais que SEUL l'icône ait un fond arrondi.

          Solution : la classe "group" sur le conteneur parent.
          - "group" marque le conteneur comme "groupe"
          - Sur les enfants, on utilise "group-hover:*" au lieu de "hover:*"
          - Quand on survole N'IMPORTE QUEL enfant, TOUS les "group-hover:*"
            se déclenchent en même temps

          Donc :
          - group-hover:text-rose-500 sur le <button> → l'icône devient rose
          - group-hover:text-rose-500 sur le <span> → le texte devient rose
          - group-hover:bg-rose-500/10 sur le <button> → fond rose
          - Le <button> a "rounded-full" → le fond est arrondi (cercle)
          - Le <span> n'a PAS de fond → pas de fond sur le texte

          Résultat : au survol, icône + texte roses, fond arrondi seulement
          sur l'icône. Exactement ce qu'on veut !
          ==================================================================== */}

      {/* Ligne d'actions : like, commentaire, repartager, vues
          ⚡(v2.12) — BUG CORRIGÉ : plus de max-w-md ! Avec max-w-md, les 4
          actions ne s'étalaient que sur les 2/3 de la carte (collées à
          gauche sur les grands écrans). justify-between + pleine largeur :
          les actions se répartissent maintenant TOUT l'espace disponible,
          comme sur X. */}
      <div className="mt-3 flex items-center justify-between text-muted-foreground">

        {/* BOUTON COMMENTER (couleur primaire/teal au hover) ouvre la page détail (zone commentaires) */}
        <div className="group flex items-center gap-1.5 cursor-pointer">
          <button onClick={(e) => {stopperPropagation(e); allerPost(); }}
            className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary/10 group-hover:text-primary cursor-pointer"
            aria-label="Commenter"
          >
            <MessageCircle className="h-4 w-4 transition-colors group-hover:text-primary" />
          </button>

          <span className="text-xs tabular-nums transition-colors group-hover:text-primary">
            {post.nbCommentaires ?? 0}
          </span>
        </div>

        {/* BOUTON REPARTAGER (couleur verte au hover) — BRANCHÉ ✅
            Toute la logique vit dans ActionsRepost : le clic ouvre un
            menu « Reposter / Reposter avec un texte » (citation). */}
        <ActionsRepost post={post} utilisateur={utilisateur} />

        {/* BOUTON AIMER (couleur rose au hover — BRANCHÉ ✅
          // ⚡(v interract 2.2) : aime = true → réaction REMPLIE et rose (fill-rose-500 = le rempli)
          // ⚡(v2.13.1) : le CŒUR est devenu un POUCE LEVÉ 👍 — le jumeau
          // exact du pouce bas du « je n'aime pas » (avant : un cœur ❤️
          // seul de son espèce, qui ne formait pas de paire avec le 👎)
          // ⚡(v2.13) : le nombre de likes est affiché SOUS FORME DE LIEN
          // → ouvre la page détail, où le compteur ouvre le modal « Aimé par »
          // (la liste des gens — exo 14 sur ta version locale !)
         */}
        <div className="group flex items-center gap-1.5 cursor-pointer">
          <button
            onClick={(e) => { stopperPropagation(e); basculerAime(); }}
            disabled={reactionEnCours}
            className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-rose-500/10 group-hover:text-rose-500 cursor-pointer"
            aria-label={aime ? "Ne plus aimer" : "Aimer"}
          >
            {/* fill-rose-500 : remplit la forme du SVG (le pouce PLEIN) */}
            <ThumbsUp
              className={`h-4 w-4 transition-colors group-hover:text-rose-500 ${
                aime ? "fill-rose-500 text-rose-500" : ""
              }`}
            />
          </button>

          <span className={`text-xs tabular-nums transition-colors group-hover:text-rose-500 ${
            aime ? "text-rose-500" : ""
          }`}>
            {nbLikes}
          </span>
        </div>

        {/* BOUTON « JE N'AIME PAS » ⚡(v2.13) — le pouce bas, façon YouTube.
            Même pattern que le pouce levé (group + group-hover), couleur
            BLEUE pour le différencier du rose. L'exclusion mutuelle vit
            dans le hook : cliquer ici vide le pouce levé, cliquer le pouce
            levé vide le pouce bas.
            (Aucune notification n'est envoyée pour un « je n'aime pas » —
             on n'est pas méchants, on est juste informatifs.) */}
        <div className="group flex items-center gap-1.5 cursor-pointer">
          <button
            onClick={(e) => { stopperPropagation(e); basculerDesaime(); }}
            disabled={reactionEnCours}
            className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-blue-500/10 group-hover:text-blue-500 cursor-pointer"
            aria-label={desaime ? "Retirer je n'aime pas" : "Je n'aime pas"}
          >
            <ThumbsDown
              className={`h-4 w-4 transition-colors group-hover:text-blue-500 ${
                desaime ? "fill-blue-500 text-blue-500" : ""
              }`}
            />
          </button>

          <span className={`text-xs tabular-nums transition-colors group-hover:text-blue-500 ${
            desaime ? "text-blue-500" : ""
          }`}>
            {nbDesaimes}
          </span>
        </div>

        {/* BOUTON VUES (couleur primaire/teal au hover) — ⚡(v2.8) BRANCHÉ :
            ce n'est pas un vrai bouton (une vue ne « se déclenche » pas au
            clic, elle se compte à l'affichage) : c'est une STATISTIQUE,
            comme la barre de stats de X. nbVues vient du hook, qui l'a
            mise à jour juste après l'enregistrement de TA vue. */}
        <div className="group flex items-center gap-1.5">
          <span
            className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary/10 group-hover:text-primary"
            aria-hidden="true"
          >
            <BarChart3 className="h-4 w-4 transition-colors group-hover:text-primary" />
          </span>
          <span className="text-xs tabular-nums transition-colors group-hover:text-primary">
            {nbVues}
          </span>
        </div>

      </div>
    </article>
  )
}