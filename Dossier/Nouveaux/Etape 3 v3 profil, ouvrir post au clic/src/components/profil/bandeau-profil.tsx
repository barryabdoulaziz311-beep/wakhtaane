// ============================================================================
//  COMPOSANT : BandeauProfil — en-tête de la page profil (style X)
// ----------------------------------------------------------------------------
//  Structure (demandée par l'utilisateur) :
//
//  ┌────────────────────────────────────────────────────┐
//  │ [X sortir]                              [Options]    │  ← ligne du haut
//  ├────────────────────────────────────────────────────┤
//  │                                                       │
//  │ [Avatar grand]              [Suivre / Ne plus suivre] │  ← bouton grisé (TODO)
//  │                                                       │
//  │ Prénom Nom                                             │
//  │ @pseudo                                                │
//  │ Bio (si elle existe)                                   │
//  │ 📅 Inscrit depuis...    📍 (plus tard)                  │
//  │                                                       │
//  │ 12 publications   0 abonnés   0 abonnements            │
//  ├────────────────────────────────────────────────────┤
//  │ [Posts] [Commentaires] [Reposts] [Aimés]              │  ← onglets
//  └────────────────────────────────────────────────────┘
// ============================================================================

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, UserPlus, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { UtilisateurPublic } from "@/types";
import { toast } from "sonner";

// Type des compteurs renvoyés par l'API /api/utilisateurs/[pseudo]
interface Compteurs {
  nbPosts: number;
  nbAbonnes: number;
  nbAbonnements: number;
}

// Liste des onglets (clé = identifiant, label = texte affiché)
type CleOnglet = "posts" | "commentaires" | "reposts" | "aimes";

interface Onglet {
  cle: CleOnglet;
  label: string;
}

const ONGLETS: Onglet[] = [
  { cle: "posts", label: "Posts" },
  { cle: "commentaires", label: "Commentaires" },
  { cle: "reposts", label: "Reposts" },
  { cle: "aimes", label: "Aimés" },
];

interface BandeauProfilProps {
  utilisateur: UtilisateurPublic;   // l'utilisateur dont on regarde le profil
  compteurs: Compteurs;             // nbPosts, nbAbonnes, nbAbonnements
  estMonProfil: boolean;            // true si on regarde notre propre profil
  ongletActif: CleOnglet;           // onglet actuellement sélectionné
  onChangerOnglet: (cle: CleOnglet) => void;  // callback quand on change d'onglet
}

// Helper : formate la date d'inscription (« Inscrit en mars 2024 »)
function formaterDateInscription(dateIso: string): string {
  const date = new Date(dateIso);
  return date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
}

export function BandeauProfil({
  utilisateur,
  compteurs,
  estMonProfil,
  ongletActif,
  onChangerOnglet,
}: BandeauProfilProps) {
  const router = useRouter();
  const couleurAvatar = utilisateur.couleur ?? "#0d9488";
  const nomComplet = [utilisateur.prenoms, utilisateur.nom].filter(Boolean).join(" ") || utilisateur.pseudo;

  return (
    <div>
      {/* === LIGNE DU HAUT : bouton retour + options === */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        {/* Bouton retour (sortir) */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          aria-label="Retour"
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="flex-1 ml-2">
          <h1 className="font-bold text-base truncate">{nomComplet}</h1>
          <p className="text-xs text-muted-foreground">{compteurs.nbPosts} publication{compteurs.nbPosts > 1 ? "s" : ""}</p>
        </div>

        {/* Bouton options (placeholder) */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => toast.info("Options — à venir")}
          aria-label="Plus d'options"
          className="rounded-full"
        >
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </div>

      {/* === BANDEAU PRINCIPAL : avatar + nom + bio + compteurs === */}
      <div className="px-4 py-4">
        {/* Avatar + bouton Suivre (côte à côte) */}
        <div className="flex items-start justify-between">
          <Avatar className="h-20 w-20 border-4 border-background -mt-12 shadow-sm">
            {utilisateur.imageProfil && (
              <AvatarImage src={utilisateur.imageProfil} alt={utilisateur.pseudo} />
            )}
            <AvatarFallback style={{ backgroundColor: couleurAvatar }} className="text-white font-bold text-xl">
              {utilisateur.initiales}
            </AvatarFallback>
          </Avatar>

          {/* Bouton Suivre / Ne plus suivre / Modifier le profil */}
          {estMonProfil ? (
            // Si c'est MON profil → bouton "Modifier le profil" (placeholder)
            <Button
              variant="outline"
              className="rounded-full"
              onClick={() => toast.info("Édition du profil — à venir")}
            >
              Modifier le profil
            </Button>
          ) : (
            // Si c'est le profil de quelqu'un d'autre → bouton Suivre
            // ⚠️ POUR L'INSTANT : désactivé (TODO étape follow)
            <Button
              variant="default"
              className="rounded-full"
              disabled
              title="Suivi — à venir dans une prochaine étape"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Suivre
            </Button>
          )}
        </div>

        {/* Nom + @pseudo */}
        <div className="mt-3">
          <h2 className="text-xl font-bold">{nomComplet}</h2>
          <p className="text-muted-foreground">@{utilisateur.pseudo}</p>
        </div>

        {/* Bio (si elle existe) */}
        {utilisateur.bio && (
          <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-wrap break-words">
            {utilisateur.bio}
          </p>
        )}

        {/* Date d'inscription */}
        <div className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <span>Inscrit en {formaterDateInscription(utilisateur.createdAt)}</span>
        </div>

        {/* Compteurs : publications / abonnés / abonnements */}
        <div className="mt-3 flex items-center gap-4 text-sm">
          <span>
            <span className="font-semibold">{compteurs.nbPosts}</span>
            <span className="text-muted-foreground ml-1">publication{compteurs.nbPosts > 1 ? "s" : ""}</span>
          </span>
          <span className="cursor-pointer hover:underline">
            <span className="font-semibold">{compteurs.nbAbonnes}</span>
            <span className="text-muted-foreground ml-1">abonné{compteurs.nbAbonnes > 1 ? "s" : ""}</span>
          </span>
          <span className="cursor-pointer hover:underline">
            <span className="font-semibold">{compteurs.nbAbonnements}</span>
            <span className="text-muted-foreground ml-1">abonnement{compteurs.nbAbonnements > 1 ? "s" : ""}</span>
          </span>
        </div>
      </div>

      {/* === ONGLETS NAVIGEABLES HORIZONTALEMENT === */}
      {/* scrollable sur mobile (overflow-x-auto) */}
      <div className="border-b border-border">
        <nav className="flex overflow-x-auto scrollbar-none">
          {ONGLETS.map((onglet) => {
            const estActif = ongletActif === onglet.cle;
            return (
              <button
                key={onglet.cle}
                onClick={() => onChangerOnglet(onglet.cle)}
                className={`flex-1 min-w-[100px] py-3 px-4 text-sm font-medium transition-colors relative ${
                  estActif
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {onglet.label}
                {/* Trait de soulignement sous l'onglet actif */}
                {estActif && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

// On exporte le type CleOnglet pour que la page puisse l'utiliser
export type { CleOnglet };
