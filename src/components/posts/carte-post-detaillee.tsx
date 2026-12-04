// ============================================================================
//  COMPOSANT : CartePostDetaillee — affichage détaillé d'un post (page /post/[id])
// ----------------------------------------------------------------------------
//  ⚠️ Ce composant est un CLIENT COMPONENT ("use client") car il utilise
//     des onClick (bouton retour, options, like, etc.)
//
//  Étape interactions ⚡(v2.0) :
//   - Like : branché (même hook useAimerPost que le feed — la preuve que
//     factoriser dans un hook custom évite de dupliquer la logique)
//   - Commentaire : bouton qui scrolle jusqu'à la zone commentaires
//   - Zone commentaires réelle (composant ZoneCommentaires) à la place du
//     placeholder « arrive bientôt »
//
// ============================================================================

"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ThumbsUp, MessageCircle, BarChart3, ThumbsDown,
  ArrowLeft, CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GrilleMedias } from "@/components/posts/grille-medias";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
// ⚡(v2.13) — le hook des DEUX réactions (pouce levé + pouce bas, exclusifs)
import { useReactionPost } from "@/hooks/use-reaction-post";
// ⚡(v2.8) — le hook qui compte la vue quand le post reste affiché
import { useEnregistrerVue } from "@/hooks/use-enregistrer-vue";
import { ZoneCommentaires } from "@/components/posts/zone-commentaires";
import { ActionsRepost } from "@/components/posts/menu-repost";
// ⚡(v2.4) — le vrai menu options (Modifier / Supprimer / Copier le lien)
import { MenuOptionsPost } from "@/components/posts/menu-options-post";
// ⚡(v2.13) — le modal « Aimé par » (la liste des gens qui ont aimé)
import { ModalAimants } from "@/components/posts/modal-aimants";


interface CartePostDetailleeProps {
  post: PostAvecAuteur;
  // L'utilisateur conneté (prop depuis le serveur) - null si visiteur
  utilisateur: UtilisateurPublic | null;
}

// Formate la date complète : "5 août 2026 à 14:30"
function formaterDateComplete(dateIso: string): string {
  const date = new Date(dateIso);
  return date.toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}


export function CartePostDetaillee({ post, utilisateur }: CartePostDetailleeProps) {
  const auteur = post.auteur;
  const couleurAvatar = auteur.couleur ?? "#0d9488";
  const nomComplet = [auteur.prenoms, auteur.nom].filter(Boolean).join(" ") || auteur.pseudo;
  const urlProfil = `/profil/${auteur.pseudo}`;

  // ----- réactions : réutilise EXACTEMENT le hook du feed. Zéro logique dupliquée. -----
  // ⚡(v2.13) — il gère maintenant le pouce levé ET le pouce bas (exclusion mutuelle
  // façon YouTube : cliquer l'un retire l'autre)
  const {
    aime, desaime, nbLikes, nbDesaimes,
    enCours: reactionEnCours,
    basculerAime, basculerDesaime,
  } = useReactionPost({
    postId:         post.id,
    initialAime:    post.aimeParMoi ?? false,
    initialDesaime: post.desaimeParMoi ?? false,
    initialNbLikes: post.nbLikes ?? 0,
    initialNbDesaimes: post.nbDesaimes ?? 0,
  });

  // ⚡(v2.13) — le modal « Aimé par » (clic sur le nombre de likes)
  const [aimantsOuverts, setAimantsOuverts] = useState(false);

  // ⚡(v2.8) — VUES : même hook que le feed. Sur cette page, le post est
  // affiché en grand dès l'arrivée → la vue se compte après 1 seconde,
  // sans rien faire. (Si on vient de le voir dans le fil, l'API répond
  // « déjà vue » et le compteur ne bouge pas d'un cran de plus.)
  const { refVue, nbVues } = useEnregistrerVue({
    postId: post.id,
    nbVuesInitial: post.nbVues ?? 0,
    activer: utilisateur !== null,
  });

  return(
    <div>
        
      {/*==== EN-TÊTE : bouton retour ======= */}
      <div className="flex items-center gap-4 px-4 py-2 border-b border-border">
        <Button variant="ghost" size="icon" onClick={() => window.history.back()} aria-label="Retour" className="rounded-full">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="font-bold text-lg">Publication</h1>
      </div>

      {/* ====== CORPS DU POST ======== */}
      <article ref={refVue} className="p-4">
        {/* Ligne d'en-tête : avatar + nom + @pseudo + menu */}
        <div className="flex items-start gap-3">
          {/* Avatar cliquable -> page profil */}
          <Link href={urlProfil} aria-label={`Voir le profil de ${auteur.pseudo}`}>
            <Avatar className="h-12 w-12 hover:opacity-80 transition-opacity">
              {auteur.imageProfil && (
                <AvatarImage src={auteur.imageProfil} alt={auteur.pseudo} />
              )}

              <AvatarFallback style={{ backgroundColor: couleurAvatar}} className="text-white font-medium">
                {auteur.initiales}
              </AvatarFallback>
            </Avatar>
          </Link>

          <div className="flex-1 min-w-0">
            {/* Nom cliquable -> page profil */}
            <Link href={urlProfil} className="hover:underline">
              <span className="font-bold text-[15px]">{nomComplet}</span>
            </Link>
            <p className="text-sm text-muted-foreground">@{auteur.pseudo}</p>
          </div>

          {/* Menu options : le VRAI menu (Modifier/Supprimer pour l'auteur,
              Copier le lien pour tous) — ⚡(v2.4) remplace le toast placeholder. */}
          <MenuOptionsPost post={post} utilisateur={utilisateur} />
        </div>

        {/* Contenu texte */}
        <div className="mt-3 text-lg leading-relaxed whitespace-pre-wrap wrap-break-word">
          {post.contenu}
        </div>
        {/* Médias (grille d'images) */}
        {post.medias.length > 0 && (
          <div className="mt-3">
            <GrilleMedias medias={post.medias} />
          </div>
        )}

        {/* === ⚡(v2.0) — POST CITÉ (repost AVEC texte = citation) ===
            Version « page détail » de la carte dans la carte : mêmes infos
            que le feed, texte NON tronqué (on est sur la page du post). */}
        {post.citePost && (
          <Link href={`/post/${post.citePost.id}`} className="mt-3 block rounded-xl border border-border overflow-hidden hover:bg-secondary/40 transition-colors">
            <div className="p-3">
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
                <span className="font-semibold truncate">
                  {[post.citePost.auteur.prenoms, post.citePost.auteur.nom].filter(Boolean).join(" ") || post.citePost.auteur.pseudo}
                </span>
                <span className="text-muted-foreground truncate">@{post.citePost.auteur.pseudo}</span>
                  <span className="text-muted-foreground">·</span>
                <time dateTime={post.citePost.createdAt} className="text-muted-foreground whitespace-nowrap">
                  {formaterDateComplete(post.citePost.createdAt)}
                </time>
              </div>

              <p className="mt-1.5 text-[15px] leading-relaxed whitespace-pre-wrap wrap-break-words text-foreground/90">
                {post.citePost.contenu}
              </p>
            </div>

            {post.citePost.medias.length > 0 && (
              <div className="px-3 pb-3">
                <GrilleMedias medias={post.citePost.medias} />
              </div>
            )}
          </Link>
        )}

        {/* Citation dont l'original a été supprimé (SetNull en BDD) */}
        {post.citePost === null && (
          <div className="mt-3 rounded-xl border border-border p-3 text-sm text-muted-foreground">
            Cette publication cite un post qui n&apos;existe plus.
          </div>
        )}

        {/* Date complète */}
        <div className="mt-4 pb-3 border-b border-border flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <time dateTime={post.createdAt}>{formaterDateComplete(post.createdAt)}</time>
        </div>

        {/* ===== BOUTONS D'ACTION (avec compteurs) ======== */}
        <div className="mt-3 pb-3 border-b border-border flex items-center justify-around text-sm">

          {/* Commenter */}
          {/*// ⚡(v interract 2.2 / branchage des données réelles)*/}
          <button onClick={() => document.getElementById("zone-commentaires")?.scrollIntoView({behavior: "smooth"})} aria-label="Commenter" 
            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-2"
          >
            <span className="h-9 w-9 flex items-center justify-center rounded-full group-hover:bg-primary/10 transition-colors">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span className="font-medium tabular-nums">{post.nbCommentaires ?? 0}</span>
          </button>

          {/* Repost — BRANCHÉ ⚡(v2.4, rétabli) via ActionsRepost (variante
              « detail » : mêmes grandes tailles que les autres boutons de
              cette page). L'ancienne version affichait un toast « à venir ». */}
          <ActionsRepost post={post} utilisateur={utilisateur} variante="detail" />

          {/* Aimer — BRANCHÉ ⚡(v2.4, rétabli) : bascule le like via le hook
              partagé (comme dans le feed) — pouce levé plein + rose si aimé.
              ⚡(v2.13) — le NOMBRE est devenu un BOUTON : il ouvre le modal
              « Aimé par » (la liste des gens — l'équivalent du clic sur
              « 12 J'aime » sur Facebook). ⚡(v2.13.1) — le cœur est devenu
              un POUCE LEVÉ 👍, le jumeau exact du pouce bas du « je n'aime
              pas » (avant : un cœur ❤️ qui ne formait pas de paire). */}
          <div className="flex items-center">
            <button onClick={basculerAime} disabled={reactionEnCours}
              aria-label={aime ? "Ne plus aimer" : "Aimer"}
              className="group flex items-center gap-2 text-muted-foreground hover:text-rose-500 transition-colors py-2"
            >
              <span className="h-9 w-9 flex items-center justify-center rounded-full group-hover:bg-rose-500/10 transition-colors">
                {/* fill-rose-500 : l'icône PLEINE et rose quand déjà aimé */}
                <ThumbsUp className={`h-5 w-5 ${aime ? "fill-rose-500 text-rose-500" : ""}`} />
              </span>
            </button>
            {/* Le compteur : un bouton SÉPARÉ qui ouvre la liste des aimants.
                (Pourquoi séparé ? Cliquer le pouce = réagir ; cliquer le
                 NOMBRE = voir QUI. Deux intentions, deux boutons.) */}
            <button
              onClick={() => setAimantsOuverts(true)}
              aria-label="Voir qui a aimé cette publication"
              className={`font-medium tabular-nums hover:underline ${aime ? "text-rose-500" : "text-muted-foreground"}`}
            >
              {nbLikes}
            </button>
          </div>

          {/* « Je n'aime pas » ⚡(v2.13) — le pouce bas, symétrique du pouce levé
              (bleu au survol, exclusion mutuelle gérée par le hook). */}
          <button onClick={basculerDesaime} disabled={reactionEnCours}
            aria-label={desaime ? "Retirer je n'aime pas" : "Je n'aime pas"}
            className="group flex items-center gap-2 text-muted-foreground hover:text-blue-500 transition-colors py-2"
          >
            <span className="h-9 w-9 flex items-center justify-center rounded-full group-hover:bg-blue-500/10 transition-colors">
              <ThumbsDown className={`h-5 w-5 ${desaime ? "fill-blue-500 text-blue-500" : ""}`} />
            </span>
            <span className={`font-medium tabular-nums ${desaime ? "text-blue-500" : ""}`}>
              {nbDesaimes}
            </span>
          </button>

          {/* Vues — ⚡(v2.8) BRANCHÉ : statistique réelle (plus de toast
              « à venir »). Une vue ne se déclenche pas au clic, elle se
              compte automatiquement après 1 seconde d'affichage. */}
          <div
            aria-label="Nombre de vues"
            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors py-2"
          >
            <span className="h-9 w-9 flex items-center justify-center rounded-full group-hover:bg-primary/10 transition-colors">
              <BarChart3 className="h-5 w-5" />
            </span>
            <span className="font-medium tabular-nums">{nbVues}</span>
          </div>

        </div>

        {/*// ⚡(v interract 2.2)*/}
        {/* ======== ZONE COMMENTAIRES ======*/}
        <ZoneCommentaires postId={post.id} utilisateur={utilisateur} />
      </article>

      {/* ⚡(v2.13) — le modal « Aimé par » : monté ICI (une seule instance),
          ouvert par le bouton-compteur de likes ci-dessus. */}
      <ModalAimants
        postId={post.id}
        ouvert={aimantsOuverts}
        onFermer={() => setAimantsOuverts(false)}
      />

    </div>
  );

}