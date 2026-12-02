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

import { useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, UserPlus, UserCheck, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { UtilisateurPublic } from "@/types";
import { toast } from "sonner";
// ⚡(v2.4) — le bouton « Modifier le profil » ouvre le ModalEditionProfil
import { ModalEditionProfil } from "@/components/profil/modal-edition-profil";
// ⚡(v2.2 rétabli en v2.4) — le hook optimiste Suivre/Suivi
import { useAbonnement } from "@/hooks/use-abonnement";

// ⚡(v2.4) — on utilise le type PARTAGÉ CompteursProfil (src/types) au lieu
// d'une interface locale : une seule définition pour la page serveur, l'API
// et ce bandeau (même règle que serialisation-post.ts)
import type { CompteursProfil as Compteurs } from "@/types";

//Liste des onglets possibles (clé = identifiant de l'onglet, label = texte affiché)
type CleOnglet = "posts" | "commentaires" | "reposts" | "aimes";

interface Onglet {
  cle: CleOnglet; // cle prend la valeur "posts", "commentaires", "reposts" ou "aimes"
  label: string;
}

const ONGLETS: Onglet[] = [ // ONGLETS est un tableau d'objets représentant les onglets du profil. ONGLETS prend Onglet[] comme type, ce qui signifie que chaque élément du tableau doit être un objet conforme à l'interface Onglet.
  { cle: "posts", label: "Publications" },
  { cle: "commentaires", label: "Commentaires" },
  { cle: "reposts", label: "Reposts" },
  { cle: "aimes", label: "Aimés" }
];
/*
représentation de la liste des onglets possibles pour le profil. Chaque onglet est défini par une clé unique (cle) et un label affiché à l'utilisateur. Le type CleOnglet est utilisé pour restreindre les valeurs possibles de cle aux quatre options définies.
const ONGLETS: {
 cle: CleOnglet;
 label: string;
}[]
 const ONGLETS: Onglet[] = [...] se lit : « ONGLETS est une constante, de
    type tableau d’Onglet, et je lui assigne ce tableau littéral. »
 */

interface BandeauProfilProps {
  utilisateur: UtilisateurPublic; // l'utilisateur dont on affiche/regarde le profil
  compteurs: Compteurs;            // (nbPosts, nbAbonnes, nbAbonnements) les compteurs (posts, abonnés, abonnements)
  estMonProfil: boolean;           // true si c'est mon profil (je suis connecté et je consulte mon propre profil)
  // ⚡(v2.2 rétabli en v2.4) : null = visiteur non connecté ; true/false = état du suivi.
  // C'est la PAGE serveur qui le calcule (elle lit la table Abonnement) et
  // le transmet jusqu'ici — le client ne touche jamais la BDD.
  abonneParMoi: boolean | null;
  ongletActif: CleOnglet;          // l'onglet actif (celui qui est sélectionné actuellement)
  onChangerOnglet: (cle: CleOnglet) => void; // callback pour changer d'onglet. Prend en paramètre la clé de l'onglet sélectionné (cle)
}

// Helper : formate la date d'inscription (ex: "Inscrit en janvier 2023")
function formaterDateInscription(dateIso: string): string {
  const date = new Date(dateIso);
  return date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
}


export function BandeauProfil({ utilisateur, compteurs, estMonProfil, abonneParMoi, ongletActif, onChangerOnglet }: BandeauProfilProps) {
  const router = useRouter();
  const couleurAvatar = utilisateur.couleur ?? "#0d9488"; // couleur par défaut si non définie
  const nomComplet = [utilisateur.prenoms, utilisateur.nom].filter(Boolean).join(" ") || utilisateur.pseudo; // filter(Boolean) filtre les valeurs falsy (null, undefined, "", etc.) et join(" ") les joint avec un espace. Cela donne prenom + nom + filter(Boolean) pour ne pas avoir d'espaces inutiles si un des deux est vide + join(" "). Si les deux sont vides, on prend le pseudo.

  // ⚡(v2.4) — état du modal « Modifier le profil » (mon profil uniquement)
  const [editionOuverte, setEditionOuverte] = useState(false);

  // ⚡(v2.2 rétabli en v2.4) — le hook optimiste du suivi : même cerveau que
  // le like (bascule immédiate, rollback si le serveur refuse)
  const { abonne, nbAbonnes, enCours: suiviEnCours, basculer } = useAbonnement({
    pseudo: utilisateur.pseudo,
    initialAbonne: abonneParMoi ?? false,
    initialNbAbonnes: compteurs.nbAbonnes,
  });

  // Après une bascule on rafraîchit : le bandeau (compteurs) et le feed
  // (l'onglet « Abonnements » de l'utilisateur visité change de contenu)
  // relisent la BDD.
  async function gererBasculeAbonnement() {
    await basculer();
    router.refresh();
  }

  // Affichage du compteur « abonnés » : version LIVE du hook si on est
  // connecté, version serveur sinon (visiteur)
  const nbAbonnesAffiche = abonneParMoi === null ? compteurs.nbAbonnes : nbAbonnes;


  return (
    <div>
      {/* ======= LIGNE DU HAUT : bouton retour + bouton options =======*/}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        {/* Bouton retour (sortir) */}
        <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Retour" className="rounded-full">
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="flex-1 ml-1">
          <h1 className="font-bold text-base truncate">{nomComplet}</h1>
          <p className="text-xs text-muted-foreground">{compteurs.nbPosts} publication{compteurs.nbPosts > 1 ? "s" : ""}</p>
        </div>

        {/* Bouton options (placeholder) */}
        <Button variant="ghost" size="icon" onClick={() => toast.info("Options — à venir")} aria-label="Plus d'options" className="rounded-full">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </div>

      {/* ======== BANDEAU PRINCIPAL : avatar + nom + bio + compteurs ====== */}
      <div className="px-4 py-4">
        {/* Avatar + bouton Suivre (côte à côte) */}
        <div className="flex items-start justify-between">
          <Avatar className="h-20 w-20 border-4 border-background -mt-12 shadow-sm">
            {utilisateur.imageProfil && (
              <AvatarImage src={utilisateur.imageProfil} alt={utilisateur.pseudo} />
            )}
            <AvatarFallback style={{backgroundColor: couleurAvatar }} className="text-white font-bold text-xl">
              {utilisateur.initiales}
            </AvatarFallback>
          </Avatar>

          {/* Bouton Suivre / Ne plus suivre / Modifier le profil */}
          {estMonProfil ? (
            // MON profil → ouvrir le modal d'édition (photo, prénom, nom, bio)
            // ⚡(v2.4) — remplace le toast « à venir »
            <Button variant="outline" className="rounded-full" onClick={() => setEditionOuverte(true)}>
              Modifier le profil
            </Button>
          ) : abonneParMoi === null ? (
            // Visiteur non connecté → l'inviter à se connecter (le vrai
            // bouton Suivre exige un compte)
            <Button
              variant="default" className="rounded-full"
              onClick={() => toast.info("Connecte-toi pour suivre " + utilisateur.pseudo)}
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Suivre
            </Button>
          ) : abonne ? (
            // Déjà abonné → « Suivi » ; clic = ne plus suivre (idempotent côté API)
            <Button
              variant="outline" className="rounded-full"
              onClick={gererBasculeAbonnement}
              disabled={suiviEnCours}
              title="Ne plus suivre"
            >
              <UserCheck className="h-4 w-4 mr-2" />
              Suivi
            </Button>
          ) : (
            // Pas encore abonné → « Suivre » (teal, le bouton principal)
            <Button
              variant="default" className="rounded-full"
              onClick={gererBasculeAbonnement}
              disabled={suiviEnCours}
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

        {/* Bio (SI (&&) elle existe) */}
        {utilisateur.bio && (
          <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-wrap wrap-break-word">
            {utilisateur.bio}
          </p>
        )}

        {/* Date d'inscription */}
        <div className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <span>Inscrit en {formaterDateInscription(utilisateur.createdAt)}</span>
        </div>

        {/* Compteurs : publications / abonnés / abonnenments */}
        <div className="mt-3 flex items-center gap-3 text-sm">
          <span>
            <span className="font-semibold">{compteurs.nbPosts}</span>
            <span className="text-muted-foreground ml-1">publication{compteurs.nbPosts > 1 ? "s" : ""}</span>
          </span>

          <span className="cursor-pointer hover:underline">
            {/* ⚡(v2.2 rétabli) — compteur « abonnés » LIVE (version optimiste du hook)
            quand un utilisateur est connecté ; version serveur sinon.
            Le clic → liste des abonnés = exo 11 des EXERCICES-PRATIQUE. */}
            <span className="font-semibold">{nbAbonnesAffiche}</span>
            <span className="text-muted-foreground ml-1">Abonné{nbAbonnesAffiche > 1 ? "s" : ""}</span>
          </span>

          <span className="cursor-pointer hover:underline">
            <span className="font-semibold">{compteurs.nbAbonnements}</span>
            <span className="text-muted-foreground ml-1">abonnement{compteurs.nbAbonnements > 1 ? "s" : ""}</span>
          </span>

          {/* ⚡(v2.8) — total de vues des publications du profil (somme des
              Post.vues, calculée par la page serveur via db.post.aggregate).
              Pas cliquable : c'est une statistique, pas une liste. */}
          <span title="Nombre total de vues des publications">
            <span className="font-semibold">{compteurs.nbVues ?? 0}</span>
            <span className="text-muted-foreground ml-1">vue{(compteurs.nbVues ?? 0) > 1 ? "s" : ""}</span>
          </span>
        </div>
      </div>

      {/* === ONGLETS NAVIGEABLES HORIZONTALEMENT === */}
      {/* scrollable sur mobile (overflow-x-auto) */}
      <div className="border-b border-border">
        {/* BARRE NAVIGEABLE - Scroll auto et Scrollbar enlevé selon les navigateurs [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden, navigue balayage. */}
        <nav className="flex overflow-x-auto [scrollbar-width:none] scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {ONGLETS.map((onglet) => {
            const estActif = ongletActif === onglet.cle; //L'onglet actif sous la boucle
            return (
              <button
                key={onglet.cle}
                onClick={() => onChangerOnglet(onglet.cle)}
                className={`flex-1 min-w-[100px] py-3 px-4 text-sm font-medium transition-colors whitespace-nowrap relative 
                  ${estActif 
                    ? "text-foreground font-semibold border-b-2 border-primary" // Onglet actif : texte foncé + souligné
                    : "text-muted-foreground hover:text-foreground" // Onglet inactif : texte gris + hover foncé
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

      {/* ⚡(v2.4) — le modal d'édition du profil : rendu ICI car c'est le
          bandeau qui porte le bouton « Modifier le profil ». Un seul
          montage, une seule source de vérité pour l'état ouvert/fermé. */}
      <ModalEditionProfil
        utilisateur={utilisateur}
        ouvert={editionOuverte}
        onFermer={() => setEditionOuverte(false)}
      />
    </div>
  );
}

//On exporte le type CleOnglet pour qu'il soit accessible depuis d'autres fichiers, notamment pour le composant PageProfil qui a besoin de connaître le type des onglets.
export type {CleOnglet};