// ============================================================================
//  COMPOSANT : ContenuOngletProfil — affiche le contenu selon l'onglet actif
// ----------------------------------------------------------------------------
//  - onglet "posts"         → les publications de l'utilisateur (CartePost)
//  - onglet "commentaires"  → ⚡(v2.8) ses commentaires, chacun avec le lien
//                             « En réponse à @x : « extrait » » vers le post
//  - onglet "reposts"       → ⚡(v2.8) ses repartages sans texte (réutilise
//                             ElementFilCarte, le composant du feed → même
//                             rendu que le fil, étiquette « X a repartagé »)
//  - onglet "aimes"         → ⚡(v2.9) les posts aimés par l'utilisateur,
//                             en CartePost comme l'onglet Publications
//                             (c'était l'exo 10 — implémenté pour la
//                             version EN LIGNE ; en local, l'exo reste le
//                             tien, la requête est dans EXERCICES-PRATIQUE.md)
// ============================================================================

"use client";

import Link from "next/link";
import { MessageCircle, Repeat2, ThumbsUp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CartePost } from "@/components/posts/carte-post";
// ⚡(v2.8) — le composant du fil fusionné : il sait déjà afficher un repost
// (étiquette « X a repartagé » + la carte du post reposté). On le réutilise
// au lieu de réécrire un rendu « profil » — un seul rendu, un seul endroit.
import { ElementFilCarte } from "@/components/posts/element-fil";
import type {
  CommentaireProfil,
  ElementFil,
  PostAvecAuteur,
  UtilisateurPublic,
} from "@/types";
import type { CleOnglet } from "@/components/profil/bandeau-profil";

interface ContenuOngletProfilProps {
  ongletActif: CleOnglet;
  posts: PostAvecAuteur[]; // posts de l'utilisateur (pour l'onglet "posts")
  // ⚡(v2.8) — données des nouveaux onglets (chargées par la page serveur)
  commentaires: CommentaireProfil[];
  reposts: ElementFil[];
  // ⚡(v2.9) — les posts AIMÉS par le profil visité (onglet "aimes") :
  // des posts normaux, affichés en CartePost. Ce sont les likes du
  // PROFIL VISITÉ, pas les miens — la page serveur a déjà fait le tri.
  aimes: PostAvecAuteur[];
  // L'utilisateur connecté (null si visiteur non connecté) — transmis aux
  // CartePost pour le menu « ... » (supprimer son propre post).
  utilisateurConnecte: UtilisateurPublic | null;
}

// ----------------------------------------------------------------------------
// Utilitaire : date relative (« il y a 5 min ») — la même que celle de
// carte-post.tsx, recopiée ici pour rester autonome (elle est minuscule ;
// le jour où tu en as assez des doublons, extrais-la dans src/lib/utils.ts !)
// ----------------------------------------------------------------------------
function formaterDateRelative(dateIso: string): string {
  const date = new Date(dateIso);
  const maintenant = new Date();
  const diffSec = Math.floor((maintenant.getTime() - date.getTime()) / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHeure = Math.floor(diffMin / 60);
  const diffJour = Math.floor(diffHeure / 24);

  if (diffSec < 60) return "à l'instant";
  if (diffMin < 60) return `il y a ${diffMin} min`;
  if (diffHeure < 24) return `il y a ${diffHeure} h`;
  if (diffJour < 7) return `il y a ${diffJour} j`;
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: date.getFullYear() !== maintenant.getFullYear() ? "numeric" : undefined,
  });
}

// ----------------------------------------------------------------------------
// Ligne « commentaire » de l'onglet Commentaires :
// avatar + nom + date + texte, puis la carte compacte du post commenté.
// ----------------------------------------------------------------------------
function LigneCommentaire({ commentaire }: { commentaire: CommentaireProfil }) {
  const auteur = commentaire.auteur;
  const nomComplet = [auteur.prenoms, auteur.nom].filter(Boolean).join(" ") || auteur.pseudo;
  // Extrait du post parent : coupé proprement à 90 caractères
  const extrait =
    commentaire.post.contenu.length > 90
      ? commentaire.post.contenu.slice(0, 90).trimEnd() + "…"
      : commentaire.post.contenu;

  return (
    <div className="border-b border-border p-4 hover:bg-secondary/30 transition-colors">
      <div className="flex gap-3 items-start">
        {/* Avatar → le profil (c'est l'auteur de TOUS les commentaires ici) */}
        <Link href={`/profil/${auteur.pseudo}`} className="shrink-0" aria-label={`Voir le profil de ${auteur.pseudo}`}>
          <Avatar className="h-10 w-10">
            {auteur.imageProfil && (
              <AvatarImage src={auteur.imageProfil} alt={auteur.pseudo} />
            )}
            <AvatarFallback style={{ backgroundColor: auteur.couleur ?? "#0d9488" }} className="text-white font-medium">
              {auteur.initiales}
            </AvatarFallback>
          </Avatar>
        </Link>

        <div className="flex-1 min-w-0">
          {/* En-tête : nom + @pseudo + date */}
          <div className="flex items-center gap-1 text-sm">
            <Link href={`/profil/${auteur.pseudo}`} className="font-semibold text-foreground hover:underline truncate">
              {nomComplet}
            </Link>
            <span className="text-muted-foreground truncate">@{auteur.pseudo}</span>
            <span className="text-muted-foreground">·</span>
            <time dateTime={commentaire.createdAt} className="text-muted-foreground whitespace-nowrap">
              {formaterDateRelative(commentaire.createdAt)}
            </time>
          </div>

          {/* Le commentaire lui-même */}
          <p className="mt-1 text-[15px] leading-relaxed whitespace-pre-wrap wrap-break-word">
            {commentaire.contenu}
          </p>

          {/* Le post commenté, en carte compacte cliquable → /post/[id] */}
          <Link
            href={`/post/${commentaire.post.id}`}
            className="mt-2 block rounded-lg border border-border p-2.5 text-[13px] text-muted-foreground hover:bg-secondary/40 transition-colors"
          >
            En réponse à{" "}
            <span className="text-foreground font-medium">@{commentaire.post.auteurPseudo}</span>
            {" : "}
            <span className="italic">« {extrait} »</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Le composant principal : aiguille selon l'onglet actif
// ----------------------------------------------------------------------------
export function ContenuOngletProfil({
  ongletActif,
  posts,
  commentaires,
  reposts,
  aimes,
  utilisateurConnecte,
}: ContenuOngletProfilProps) {
  // --- Onglet Posts : afficher la liste des posts ---
  if (ongletActif === "posts") {
    if (posts.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
            <MessageCircle className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="font-semibold">Pas encore de publication</p>
          <p className="text-sm text-muted-foreground mt-1">
            Quand cet utilisateur publiera, ses posts apparaîtront ici.
          </p>
        </div>
      );
    }

    return (
      <div>
        {posts.map((post) => (
          <CartePost key={post.id} post={post} utilisateur={utilisateurConnecte} />
        ))}
      </div>
    );
  }

  // --- ⚡(v2.8) Onglet Commentaires : les commentaires de l'utilisateur ---
  if (ongletActif === "commentaires") {
    if (commentaires.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
            <MessageCircle className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="font-semibold">Aucun commentaire pour l&apos;instant</p>
          <p className="text-sm text-muted-foreground mt-1">
            Quand cet utilisateur commentera une publication, ses commentaires
            apparaîtront ici.
          </p>
        </div>
      );
    }

    return (
      <div>
        {commentaires.map((commentaire) => (
          <LigneCommentaire key={commentaire.id} commentaire={commentaire} />
        ))}
      </div>
    );
  }

  // --- ⚡(v2.8) Onglet Reposts : les repartages sans texte ---
  // ElementFilCarte fait tout le travail (étiquette « X a repartagé » +
  // carte du post). Même rendu que le feed → l'utilisateur n'est pas dépaysé.
  if (ongletActif === "reposts") {
    if (reposts.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
            <Repeat2 className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="font-semibold">Aucun repartage pour l&apos;instant</p>
          <p className="text-sm text-muted-foreground mt-1">
            Quand cet utilisateur repartagera une publication (sans texte),
            elle apparaîtra ici. Ses reposts AVEC texte sont des citations :
            elles figurent dans l&apos;onglet « Publications ».
          </p>
        </div>
      );
    }

    return (
      <div>
        {reposts.map((element) => (
          <ElementFilCarte key={element.post.id} element={element} utilisateur={utilisateurConnecte} />
        ))}
      </div>
    );
  }

  // --- ⚡(v2.9) Onglet Aimés : les posts aimés par l'utilisateur ---
  // Même rendu que l'onglet « Publications » : des CartePost. Le pouce levé
  // de chaque carte reflète l'état du VISITEUR (aimeParMoi calculé côté page
  // serveur) — si J'ai aussi aimé un post que ce profil a aimé, mon pouce
  // est rose, sinon gris. Les vues sont comptées comme partout (la carte
  // reste affichée 1 s → 1 vue).
  // ⚡(v2.13.1) — l'icône passe du cœur au POUCE LEVÉ, comme le bouton.
  if (ongletActif === "aimes") {
    if (aimes.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
            <ThumbsUp className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="font-semibold">Aucune publication aimée pour l&apos;instant</p>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm">
            Quand cet utilisateur aimera une publication (le pouce levé sous le
            post), elle apparaîtra ici.
          </p>
        </div>
      );
    }

    return (
      <div>
        {aimes.map((post) => (
          <CartePost key={post.id} post={post} utilisateur={utilisateurConnecte} />
        ))}
      </div>
    );
  }

  // Cas par défaut (théoriquement inatteignable : CleOnglet couvre tout)
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
        <MessageCircle className="h-6 w-6 text-muted-foreground" />
      </div>
      <p className="font-semibold">Onglet inconnu</p>
    </div>
  );
}
