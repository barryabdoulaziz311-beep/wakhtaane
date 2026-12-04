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
import { ArrowLeft, CalendarDays, UserPlus, UserCheck, MoreHorizontal, Newspaper, MessageCircle, Repeat2, ThumbsUp } from "lucide-react";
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
  icone: typeof Newspaper; // ⚡(v2.13) — l'icône affichée sur mobile (label seul sur grand écran)
}

const ONGLETS: Onglet[] = [
  { cle: "posts",        label: "Publications", icone: Newspaper },
  { cle: "commentaires", label: "Commentaires", icone: MessageCircle },
  { cle: "reposts",      label: "Reposts",      icone: Repeat2 },
  { cle: "aimes",        label: "Aimés",        icone: ThumbsUp }, // ⚡(v2.13.1) pouce levé (avant : cœur)
];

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

        {/* Compteurs : publications / abonnés / abonnements
            ⚡(v2.13) — les compteurs abonnés/abonnements deviennent des LIENS
            (→ les pages /profil/[pseudo]/abonnes et /abonnements — l'ancien
            exo 11, désormais implémenté). Et le compteur de VUES a été
            RETIRÉ du profil à la demande de l'apprenti : les vues restent
            visibles post par post (cartes + page détail), le total n'apportait
            rien à côté des abonnés. */}
        <div className="mt-3 flex items-center gap-3 text-sm">
          <span>
            <span className="font-semibold">{compteurs.nbPosts}</span>
            <span className="text-muted-foreground ml-1">publication{compteurs.nbPosts > 1 ? "s" : ""}</span>
          </span>

          {/* ⚡(v2.13) — lien vers la page « Abonnés » */}
          <Link href={`/profil/${utilisateur.pseudo}/abonnes`} className="hover:underline">
            {/* ⚡(v2.2 rétabli) — compteur « abonnés » LIVE (version optimiste du hook)
            quand un utilisateur est connecté ; version serveur sinon. */}
            <span className="font-semibold">{nbAbonnesAffiche}</span>
            <span className="text-muted-foreground ml-1">abonné{nbAbonnesAffiche > 1 ? "s" : ""}</span>
          </Link>

          {/* ⚡(v2.13) — lien vers la page « Abonnements » */}
          <Link href={`/profil/${utilisateur.pseudo}/abonnements`} className="hover:underline">
            <span className="font-semibold">{compteurs.nbAbonnements}</span>
            <span className="text-muted-foreground ml-1">abonnement{compteurs.nbAbonnements > 1 ? "s" : ""}</span>
          </Link>
        </div>
      </div>

      {/* === ONGLETS — ⚡(v2.13) réparés sur MOBILE ===
          AVANT : flex + overflow-x-auto + min-w-[100px] → 4 onglets × 100 px
          = 400 px dans un écran de 375 px → tout se tassait, la barre
          scrolait à l'horizontale et le marqueur actif partait hors champ.

          APRÈS : `grid grid-cols-4` — la largeur disponible est PARTAGÉE EN
          4 PARTIES ÉGALES, quoi qu'il arrive (même sur un petit écran) :
            - plus de scroll horizontal, plus de tassement ;
            - l'ICÔNE au-dessus du label sur mobile (façon X — un écran de
              375 px n'a jamais su afficher « Publications » et
              « Commentaires » côte à côte en entier) ;
            - sur sm+ : icône + label côte à côte, comme avant.
          Le marqueur (le trait sous l'onglet actif) reste le span absolu
          h-1 : avec la grille, il couvre exactement SA colonne — visible
          sur tous les écrans, c'était le 2e bug signalé. */}
      <div className="border-b border-border">
        <nav className="grid grid-cols-4" aria-label="Onglets du profil">
          {ONGLETS.map((onglet) => {
            const estActif = ongletActif === onglet.cle; //L'onglet actif sous la boucle
            const Icone = onglet.icone; // ⚡(v2.13) — l'icône de l'onglet
            return (
              <button
                key={onglet.cle}
                onClick={() => onChangerOnglet(onglet.cle)}
                className={`relative flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2
                  py-2.5 sm:py-3 px-1 sm:px-4 text-xs sm:text-sm transition-colors
                  ${estActif
                    ? "text-foreground font-semibold" // Onglet actif : texte foncé + trait teal dessous
                    : "text-muted-foreground hover:text-foreground" // Onglet inactif : texte gris + hover foncé
                 }`}
                aria-current={estActif ? "page" : undefined}
              >
                {/* L'icône : toujours visible (c'est ELLE qui sauve le mobile) */}
                <Icone className="h-5 w-5 shrink-0" />
                {/* Le label : complet sur tous les écrans désormais — la
                    grille laisse la place, et text-xs le tient sur mobile */}
                <span className="whitespace-nowrap">{onglet.label}</span>

                {/* Trait de soulignement sous l'onglet actif — ⚡(v2.13) :
                    left-2 right-2 (pas 0) pour respirer, et il ne déborde
                    plus jamais puisque la grille fixe la largeur. */}
                {estActif && (
                  <span className="absolute bottom-0 left-2 right-2 h-1 bg-primary rounded-t-full" />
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