// ============================================================================
//  COMPOSANT : CartePost
// ----------------------------------------------------------------------------
//  Affiche UN post dans le feed. Layout style X/Twitter :
//
//    [Avatar]  Prénom Nom @pseudo · 2h
//              Texte du post ici, sur plusieurs lignes si besoin.
//              [Image(s) si présentes — à venir]
//
//              ❤️ 12    💬 3    🔁 5    👁 142
//              (les interactions seront ajoutées plus tard)
//
//
// ⚡(v interract 2.2)
//  Étape interactions — ce qui devient VRAI dans cette version :
//   - Like : branché sur /api/posts/[id]/aimer via le hook useAimerPost
//     (mise à jour optimiste + rollback + synchro serveur)
//   - Commentaire : le bouton ouvre la page de détail /post/[id], qui
//     contient la zone commentaires
//   - Repost / Vues : encore placeholders → c'est TON exercice (roadmap)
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
import { Heart, MessageCircle, BarChart3, Repeat2 } from "lucide-react";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
import { GrilleMedias } from "@/components/posts/grille-medias";
import { toast } from "sonner";
import { MenuOptionsPost } from "@/components/posts/menu-options-post";
import { useAimerPost } from "@/hooks/use-aimer-post";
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

  // ⚡(v interract 2.2)
  // ----- Like : tout l'état + la logique vivent dans le hook useAimerPost -----
  // (initialisé depuis les données chargées par le serveur : aimeParMoi/nbLikes)
  // enCours: likeEnCours, basculerAime: fonction pour basculer le like
  const {aime, nbLikes, enCours: likeEnCours, basculer: basculerAime} = useAimerPost({
    postId: post.id,
    initialAime: post.aimeParMoi ?? false,
    initialNbLikes: post.nbLikes ?? 0,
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
    <article className="border-b border-border p-4 hover:bg-secondary/30 transition-colors"
      onClick={allerPost} //Ouvre la page détail
    >
      <div className="flex gap-3 items-start"> {/* items-start : aligne les éléments du début de la ligne/ Nous permet quand on clique plus en bas de l'avatar que ça n'ouvre pas le profil mais le post */}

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

        {/* Corps du post */}
        <div className="flex-1 min-w-0">
          {/* Ligne d'en-tête : nom + pseudo + date + menu */}
          <div className="flex items-center gap-1 text-sm">
            {/* Nom (cliquable -> profil*/}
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

            {/* Menu « ... » à droite (supprimer son post si on en est l'auteur) */}
            <div className="ml-auto"> {/* margin-left:auto; pousse le post à droite */}
              <MenuOptionsPost post={post} utilisateur={utilisateur} />
            </div>
            {/* fermeture de la ligne d'en-tête text-sm.
              🛠 FIX : l'original fermait flex-1 ICI (3 </div> d'affilée)
                puis le refermait encore 2 fois en bas → un </div> orphelin
                → le fichier ne compilait même pas. flex-1 reste donc ouvert
                jusqu'à la fin de la carte (contenu + actions dedans).
            */}
          </div>

          {/* Contenu du post */}
          {/* whitespace-pre-wrap : conserve les retours à la ligne tapés par l'user */}
          {/* break-words : casse les mots très longs pour ne pas casser la mise en page */}
          <div className="mt-1 text-[15px] leading-relaxed whitespace-pre-wrap wrap-break-word">
            {post.contenu}
          </div>

          {/* Affichage personnalisé selon le nb d'images (1, 2, 3, ou 4) */}
          {/* === Médias (grille d'images) === */}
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

          {/* Ligne d'actions : like, commentaire, repartager, vues (placeholders) */}
          <div className="mt-3 flex items-center justify-between max-w-md text-muted-foreground">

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
              // ⚡(v interract 2.2) : aime = true → cœur REMPLI et rose (fill-rose-500 = le rempli)
             */}
            <div className="group flex items-center gap-1.5 cursor-pointer">
              <button
                onClick={(e) => { stopperPropagation(e); basculerAime(); }}
                disabled={likeEnCours}
                className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-rose-500/10 group-hover:text-rose-500 cursor-pointer"
                aria-label={aime ? "Ne plus aimer" : "Aimer"}
              >
                {/* fill-current : remplit la forme du SVG avec la couleur du texte */}
                <Heart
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

            {/* BOUTON VUES (couleur primaire/teal au hover) */}
            <div className="group flex items-center gap-1.5 cursor-pointer">
              <button
                className="h-8 w-8 flex items-center justify-center rounded-full transition-colors group-hover:bg-primary/10 group-hover:text-primary"
                aria-label="Vues"
              >
                <BarChart3 className="h-4 w-4 transition-colors group-hover:text-primary" />
              </button>
              <span className="text-xs tabular-nums transition-colors group-hover:text-primary">0</span>
            </div>

          </div>

        </div>
      </div>
    </article>
  )
}