// ============================================================================
//  COMPOSANT : ContenuOngletProfil — affiche le contenu selon l'onglet actif
// ----------------------------------------------------------------------------
//  - onglet "posts" → liste les posts de l'utilisateur (avec CartePost)
//  - autres onglets → placeholder "Bientôt disponible"
// ============================================================================

"use client";

import { CartePost } from "@/components/posts/carte-post";
import { MessageCircle, Repeat2, Heart } from "lucide-react";
import type { PostAvecAuteur, UtilisateurPublic } from "@/types";
import type { CleOnglet } from "@/components/profil/bandeau-profil";

interface ContenuOngletProfilProps {
  ongletActif: CleOnglet;
  posts: PostAvecAuteur[];  // posts de l'utilisateur (pour l'onglet "posts")
  // L'utilisateur connecté (null si visiteur non connecté) — transmis aux
  // CartePost pour le menu « ... » (supprimer son propre post).
  utilisateurConnecte: UtilisateurPublic | null;
}

export function ContenuOngletProfil({ ongletActif, posts, utilisateurConnecte }: ContenuOngletProfilProps) {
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

  // --- Autres onglets : placeholders ---
  // On mappe chaque onglet à une icône + message
  const placeholders: Record<Exclude<CleOnglet, "posts">, { icone: typeof MessageCircle; message: string }> = {
    commentaires: {
      icone: MessageCircle,
      message: "Les commentaires de cet utilisateur apparaîtront ici une fois la fonctionnalité disponible.",
    },
    reposts: {
      icone: Repeat2,
      message: "Les reposts de cet utilisateur apparaîtront ici une fois la fonctionnalité disponible.",
    },
    aimes: {
      icone: Heart,
      message: "Les posts aimés par cet utilisateur apparaîtront ici une fois la fonctionnalité disponible.",
    },
  };

  const { icone: Icone, message } = placeholders[ongletActif as Exclude<CleOnglet, "posts">];

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
        <Icone className="h-6 w-6 text-muted-foreground" />
      </div>
      <p className="font-semibold">Bientôt disponible</p>
      <p className="text-sm text-muted-foreground mt-1 max-w-sm">{message}</p>
    </div>
  );
}
