// ============================================================================
//  COMPOSANT : ZoneCommentaires — la section commentaires d'un post
//  ⚡(v2.0) — fichier ajouté (étape interactions)
// ----------------------------------------------------------------------------
//  Vit dans la page /post/[id], sous la CartePostDetaillee.
//
//  Ce qui est implémenté :
//   - chargement des commentaires au montage (fetch GET, useEffect)
//   - envoi d'un commentaire (POST /api/posts/[id]/commentaires)
//   - RÉPONSES imbriquées : l'API renvoie une liste PLATE avec repondAId ;
//     c'est CE composant qui construit l'arbre (racines + réponses rangées
//     sous leur parent) et qui l'affiche indenté, façon X
//   - bouton « Répondre » sur chaque commentaire → la zone de saisie
//     passe en mode « En réponse à @pseudo » (annulable)
//   - états chargement (skeletons) / vide / erreur / liste
//
//  ⚡(v2.12) — BUG CORRIGÉ (le bug Moussa/Awa) : quand on cliquait
//      « Répondre » sur la réponse d'Awa (elle-même réponse au commentaire
//      de Moussa), la saisie passait en mode « En réponse à @moussa » !
//      Deux causes, deux corrections :
//       1) le bouton Répondre des réponses appelait demarrerReponse(racine)
//          au lieu de demarrerReponse(reponse) → désormais on répond à LA
//          réponse cliquée ;
//       2) l'API aplatissait les réponses-à-réponses vers la racine (voir
//          route.ts) → désormais elle garde le parent DIRECT, et c'est ce
//          composant qui regroupe sous la racine (fonction racineDe) tout
//          en affichant le VRAI destinataire (« en réponse à @awa »).
//      Le fil reste visuellement à 1 niveau (façon X) : les réponses de
//      réponses s'affichent au même niveau d'indentation, avec l'étiquette
//      du destinataire direct pour s'y retrouver.
// ============================================================================

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, MessageCircle, CornerDownRight, X } from "lucide-react";
import { toast } from "sonner";
import type { CommentaireAvecAuteur, UtilisateurPublic } from "@/types";

// Même limite que pour les posts (cohérence avec la validation API)
const MAX_CARACTERES = 500;

interface ZoneCommentairesProps {
  postId: string;
  // L'utilisateur connecté (en prop depuis le serveur) — null si visiteur
  utilisateur: UtilisateurPublic | null;
}

// Date relative — même utilitaire que carte-post.tsx (dupliqué ici pour
// garder chaque fichier autonome ; regrouper les utilitaires dans
// src/lib/dates.ts serait un bon exercice de refactoring !)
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
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

// Un « nœud » du fil de discussion : un commentaire RACINE + ses réponses
// (rangées dans l'ordre d'arrivée, l'API les renvoie triées par date)
interface FilCommentaire {
  racine: CommentaireAvecAuteur;
  reponses: CommentaireAvecAuteur[];
}


export function ZoneCommentaires({postId, utilisateur}: ZoneCommentairesProps) {
  const router = useRouter();
  
  const [commentaires, setCommentaires] = useState<CommentaireAvecAuteur[]>([])
  // 🛠 v2.4 — chargement démarre à TRUE : les commentaires se chargent dans
  // un useEffect au montage ; avec false, l'état « vide » s'affichait une
  // fraction de seconde AVANT le premier fetch (flash « aucun commentaire »
  // puis la liste apparaît). true = on affiche le loader dès le départ.
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(false);

  // ------ Zone de saisie --------
  const [contenu, setContenu] = useState("");
  const [envoiEnCours, setEnvoiEnCours] = useState(false);

  // --- Mode « répondre à un commentaire » ---
  // null → on écrit un commentaire RACINE (réponse directe au post)
  // rempli → on répond à CE commentaire (l'API rangera la réponse sous lui)
  const [cibleReponse, setCibleReponse] = useState<CommentaireAvecAuteur | null>(null);

  // Référence vers le textarea : quand on clique « Répondre », on y place
  // le focus pour que l'utilisateur tape immédiatement.
  const zoneSaisie = useRef<HTMLTextAreaElement>(null);

  const peutEnvoyer = contenu.trim().length > 0 && contenu.length <= MAX_CARACTERES && !envoiEnCours;

  /**
   * (Re)charge les commentaires depuis l'API.
   * Appelée au montage ET après un envoi réussi — comme ça, la liste
   * affichée vient toujours de la source de vérité (le serveur).
   */
  async function chargerCommentaires() {
    setChargement(true);
    setErreur(false);

    try {
      const reponse = await fetch(`/api/posts/${postId}/commentaires`, {
        credentials: "include",
      });

      const donnees = await reponse.json();
      if (!reponse.ok || !donnees.ok) {
        throw new Error(donnees.message ?? "Erreur serveur");
      }

      setCommentaires(donnees.donnees.commentaires)
    } catch {
      setErreur(true);
    } finally {
      setChargement(false);
    }
  }
  // useEffect + [] : une seule fois, au montage du composant.
  useEffect(() => {
    chargerCommentaires();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId]);


  /**
   * Envoie le commentaire (ou la RÉPONSE) au serveur.
   * 1. garde-fou  2. fetch POST { contenu, repondAId }
   * 3. succès → reset + recharge la liste + router.refresh() pour mettre
   *    à jour le compteur nbCommentaires rendu par le serveur plus haut
   */
  async function gererEnvoiCommentaire() {
    if (!peutEnvoyer) return;
    setEnvoiEnCours(true);

    try {
      const reponse = await fetch(`/api/posts/${postId}/commentaires`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        credentials: "include", // <- le cookie JWT !
        body: JSON.stringify({
          contenu,
          // L'id du commentaire auquel on répond (null si racine).
          // L'API vérifie qu'il appartient au même post, et APLATIT si on
          // répond à une réponse (elle se range sous la racine, façon X).
          repondAId: cibleReponse?.id ?? null,
        }),
      });

      const donnees = await reponse.json();
      if (!reponse.ok || !donnees.ok) {
        // Erreur de validation champ par champ (ex: contenu trop long)
        toast.error(donnees.erreurs?.contenu ?? donnees.message ?? "Erreur serveur");
        return;
      }

      // Succès : reset de la saisie, recharge de la liste...
      setContenu("");
      setCibleReponse(null);
      await chargerCommentaires();
    toast.success(cibleReponse ? "Réponse publiée !" : "Commentaire publié !");
      // …et refresh des Server Components : le compteur de commentaires dans
      // la barre d'actions de la page se met à jour sans recharger la page.
      router.refresh();
    } catch {
      toast.error("Impossible de contacter le serveur");
    } finally {
      setEnvoiEnCours(false);
    }
  }

  /**
   * Passe en mode "répondre à ce commentaire" et focus la saisie.
   */
  function demarrerReponse(cible: CommentaireAvecAuteur) {
    setCibleReponse(cible);
    // Petit délai : laisser React re-render l'indicateur avant le focus
    setTimeout(() => zoneSaisie.current?.focus(), 50);
  }

  /**
   * Construit l'arbre des fils de discussion depuis la liste PLATE de
   * l'API — useMemo : le calcul ne refait que si la liste change.
   *
   * ⚡(v2.12) — L'API enregistre désormais le parent DIRECT (plus
   * d'aplatissement serveur) : une réponse à une réponse peut donc avoir
   * un parent qui n'est PAS une racine. Pour garder le fil à UN niveau
   * visuel (façon X), on REMONTE la chaîne repondAId → repondAId → …
   * jusqu'à la racine, et on range la réponse sous elle.
   * Compatible avec les ANCIENNES données (aplaties vers la racine) :
   * leur chaîne ne fait qu'un maillon, la remontée s'arrête immédiatement.
   */
  const fils: FilCommentaire[] = useMemo(() => {
    // 0. ⚡(v2.12) — Table id → commentaire : pour remonter les filiations
    //    sans refaire de find() à chaque étape (O(n) au lieu de O(n²)).
    const parId = new Map(commentaires.map((c) => [c.id, c]));

    // Remonte la chaîne des parents jusqu'à la RACINE du fil.
    // Garde-fou : 100 itérations max (une boucle dans des données
    // corrompues ne pourra jamais geler la page — on renvoie null = ignoré).
    function racineDe(c: CommentaireAvecAuteur): CommentaireAvecAuteur | null {
      let courant = c;
      let gardeFou = 0;
      while (courant.repondAId !== null && gardeFou < 100) {
        const parent = parId.get(courant.repondAId);
        if (!parent) return null; // parent absent de la liste (anormal) → on ignore
        courant = parent;
        gardeFou++;
      }
      return courant.repondAId === null ? courant : null;
    }

    // 1. Les racines (repondAId null), dans l'ordre du serveur (date asc)
    const racines = commentaires.filter((c) => c.repondAId === null);

    // 2. Toutes les réponses (quel que soit leur niveau réel), rangées
    //    par RACINE de fil — c'est le regroupement VISUEL façon X.
    const reponsesParRacine = new Map<string, CommentaireAvecAuteur[]>();
    for (const c of commentaires) {
      if (c.repondAId === null) continue; // les racines ne se rangent pas
      const racine = racineDe(c);
      if (!racine) continue; // fil cassé (parent introuvable) : on n'affiche pas
      const groupe = reponsesParRacine.get(racine.id) ?? [];
      groupe.push(c); // ordre d'arrivée = ordre du serveur (date asc)
      reponsesParRacine.set(racine.id, groupe);
    }

    // 3. Chaque racine + SES réponses (même les réponses de réponses,
    //    toutes au même niveau d'indentation, avec leur étiquette)
    return racines.map((racine) => ({
      racine,
      reponses: reponsesParRacine.get(racine.id) ?? [],
    }));
  }, [commentaires]);


  return (
    <div className="mt-6" id="zone-commentaires">
      <h2 className="font-bold text-lg mb-4">
        Commentaires={" "}
        <span className="text-sm font-normal text-muted-foreground">
          ({commentaires.length})
        </span>
      </h2>

      {/*======= Zone de saisie (si connecté) ======*/}
      {utilisateur ? (
        <div className="border-b border-border pb-4 mb-4 flex gap-3">
          <Avatar className="h-9 w-9 shrink-0">
            {utilisateur.imageProfil && (
              <AvatarImage src={utilisateur.imageProfil} alt={utilisateur.pseudo} />
            )}
            <AvatarFallback
              style={{ backgroundColor: utilisateur.couleur }}
              className="text-white font-medium text-sm"
            >
              {utilisateur.initiales}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            {/* Indicateur "En réponse à @pseudo" + bouton Annuler */}
            {cibleReponse && (
              <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground bg-secondary/60 rounded-lg px-3 py-1.5">
                <span>
                  En réponse à{" "}
                  <Link href={`/profil/${cibleReponse.auteur.pseudo}`} className="text-primary hover:underline font-medium">
                    @{cibleReponse.auteur.pseudo}
                  </Link>
                </span>

                <button onClick={() => setCibleReponse(null)}
                  className="flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
                  aria-label="Annuler la réponse"
                >
                  <X className="h-3 w-3" />
                  Annuler
                </button>
              </div>
            )}

            <Textarea ref={zoneSaisie} value={contenu} onChange={(e) => setContenu(e.target.value)}
              placeholder={
                cibleReponse 
                  ? `Réponds à @${cibleReponse.auteur.pseudo}...`
                  : `Réponds à cette publication...`
              }
              disabled={envoiEnCours}
              maxLength={MAX_CARACTERES + 50}
              className="min-h-[70px] resize-none border-0 bg-transparent focus-visible:ring-0 px-0 text-[15px] placeholder:text-muted-foreground/60"
            />
            <div className="flex items-center justify-between pt-2">
              <span className={`text-xs tabular-nums ${MAX_CARACTERES - contenu.length < 50
               ? "text-amber-500"
               : "text-muted-foreground"}`}
              >
                {MAX_CARACTERES - contenu.length}
              </span>

              <Button onClick={gererEnvoiCommentaire} disabled={!peutEnvoyer}
                className="rounded-full px-4"
              >
                {envoiEnCours ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                    Envoie...
                  </>
                ) : (
                  cibleReponse ? "Répondre" : "Commenter"
                )}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        // Non connecté (page publique) : invitation à se connecter
        <div className="border-b border-border pb-4 mb-4 text-sm text-muted-foreground text-center">
          <Link href="/connexion" className="text-primary hover:underline font-medium">
            Connecte-toi
          </Link>{" "}
          pour répondre à cette publication.
        </div>
      )}

      {/*========= Etats : chargement / erreur / vide / liste ======== */}
      {chargement ? (
        // Chargement : skeletons (lignes grises animées) - jamais de flash vide
        <div className="space-y-4 py-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-3">
              <Skeleton className="h-9 w-9 rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-32" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      ) : erreur ? (
        <div className="py-8 text-center text-sm text-muted-foreground">
          Impossible de charger les commentaires.
          <Button variant="ghost" size="sm" className="ml-2" onClick={chargerCommentaires}>
            Réessayer
          </Button>
        </div>
      ) : commentaires.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
            <MessageCircle className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="font-semibold">Aucun commentaire pour l&apos;instant</p>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm">
            Lance la conversation : sois la première personne à répondre !
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {/* Chaque FIL : la racine, puis ses réponses indentées */}
          {fils.map(({racine, reponses}) => (
            <div key={racine.id}>
              {/*----- Commentaire racine ------- */}
              <CommentaireItem commentaire={racine} surRepondre={() => demarrerReponse(racine)} peutRepondre={utilisateur !== null} />
              
              {/* ---- Réponses (indentées, avec fil vertical) ---- */}
              {reponses.length > 0 && (
                <div className="ml-10 sm:ml-12 border-l-2 border-border pl-3 space-y-0 divide-y divide-border/60">
                  {reponses.map((reponse) => (
                    <CommentaireItem
                      key={reponse.id}
                      commentaire={reponse}
                      // ⚡(v2.12) — BUG CORRIGÉ : on répond à LA RÉPONSE
                      // sur laquelle on a cliqué, plus à la racine du fil.
                      // Avant : demarrerReponse(racine) → « En réponse à
                      // @moussa » même en répondant à la réponse d'Awa !
                      surRepondre={() => demarrerReponse(reponse)}
                      peutRepondre={utilisateur !== null}
                      estReponse
                      // ⚡(v2.12) — le VRAI destinataire pour l'étiquette :
                      // on ne la montre QUE si le parent direct n'est PAS
                      // la racine (répondre directement au 1er commentaire
                      // du fil n'a pas besoin d'étiquette, c'est évident).
                      pseudoParentDirect={
                        reponse.repondAId !== racine.id
                          ? reponse.repondAAuteurPseudo
                          : null
                      }
                    />
                  ))}
            </div>
            )}
           </div>
          ))}
        </div>
      )}
    </div>
  );

}


// ----------------------------------------------------------------------------
//  SOUS-COMPOSANT : CommentaireItem — un commentaire (racine ou réponse)
// ----------------------------------------------------------------------------
//  Séparé du composant principal pour garder ZoneCommentaires lisible :
//  même en-tête compact que CartePost + bouton « Répondre ».
// ----------------------------------------------------------------------------
interface CommentaireItemProps {
  commentaire: CommentaireAvecAuteur;
  surRepondre: () => void;
  peutRepondre: boolean;
  estReponse?: boolean; // false (défaut) = racine
  // ⚡(v2.12) — pseudo du parent DIRECT (null = pas d'étiquette) :
  // l'étiquette « en réponse à @x » n'apparaît que pour les réponses
  // AUX RÉPONSES (quand le parent direct n'est pas la racine du fil).
  pseudoParentDirect?: string | null;
}


function CommentaireItem({ commentaire: c, surRepondre, peutRepondre, estReponse = false, pseudoParentDirect = null }: CommentaireItemProps) {
  return (
    <article className="py-3 flex gap-3">
      <Link href={`/profil/${c.auteur.pseudo}`} className="shrink-0" aria-label={`Voir le profil de ${c.auteur.pseudo}`}>
        <Avatar className={`hover:opacity-80 transition-opacity ${estReponse ? "h-8 w-8" : "h-9 w-9"}`}>
          {c.auteur.imageProfil && (
            <AvatarImage src={c.auteur.imageProfil} alt={c.auteur.pseudo} />
          )}
          <AvatarFallback
            style={{ backgroundColor: c.auteur.couleur ?? "#0d9488" }}
            className="text-white font-medium text-sm"
          >
            {c.auteur.initiales}
          </AvatarFallback>
        </Avatar>
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 text-sm flex-wrap">
          <Link href={`/profil/${c.auteur.pseudo}`} className="font-semibold hover:underline truncate">
            {[c.auteur.prenoms, c.auteur.nom].filter(Boolean).join(" ") || c.auteur.pseudo}
          </Link>
          <Link href={`/profil/${c.auteur.pseudo}`} className="text-muted-foreground hover:underline truncate">
            @{c.auteur.pseudo}
          </Link>
          <span className="text-muted-foreground">·</span>
          <time dateTime={c.createdAt} className="text-muted-foreground whitespace-nowrap" title={new Date(c.createdAt).toLocaleString("fr-FR")}>
            {formaterDateRelative(c.createdAt)}
          </time>

          {/* Étiquette « En réponse à @x » — ⚡(v2.12) : n'apparaît que
              pour les réponses AUX RÉPONSES (pseudoParentDirect est fourni
              par le parent UNIQUEMENT dans ce cas ; répondre directement
              à la racine du fil n'a pas besoin d'étiquette, c'est évident). */}
          {estReponse && pseudoParentDirect &&(
            <span className="text-xs text-muted-foreground flex items-center gap-0.5">
              <CornerDownRight className="h-3 w-3" />
              en réponse à
              <Link href={`/profil/${pseudoParentDirect}`} className="hover:underline">
                @{pseudoParentDirect}
              </Link>
            </span>
          )}
        </div>

        <div className="mt-0.5 text-[15px] leading-relaxed whitespace-pre-wrap wrap-break-words">
          {c.contenu}
        </div>

        {/* Bouton "Répondre" (visible au survol, ou toujours sur tactile) */}
        {peutRepondre && (
          <button onClick={surRepondre} aria-label={`Répondre au commentaire de ${c.auteur.pseudo}`}
            className="mt-1 text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer"
          >
            Répondre
          </button>
        )}
      </div>
    </article>
  );
}