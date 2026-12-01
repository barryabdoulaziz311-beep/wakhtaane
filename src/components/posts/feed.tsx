// ============================================================================
//  COMPOSANT : Feed — le fil d'actualité (onglets + fil fusionné)
// ----------------------------------------------------------------------------
//  Contient :
//   1. L'en-tête sticky avec les ONGLETS « Pour toi / Abonnements » + Actualiser
//   2. La liste des ElementFilCarte (posts + « X a repartagé »)
//
//  ⚡(v2.4) — ONGLETS + FIL FUSIONNÉ :
//   - « Pour toi »      → GET /api/posts?filtre=tout (tout le monde)
//   - « Abonnements »   → GET /api/posts?filtre=abonnements (les gens que
//                          je suis + mes propres posts/reposts, comme sur X)
//   Changer d'onglet fetch la nouvelle liste côté client (sans recharger
//   la page). Les données initiales viennent du serveur (props).
//
//  Gestion d'état :
//   - elements : la liste affichée. Initialisée avec les props (chargées
//     côté serveur) puis RESynchronisée à chaque refresh — car useState ne
//     lit ses props qu'au MONTAGE, alors que router.refresh() (après une
//     publication) fait redescendre de NOUVELLES props.
//   - onglet : l'onglet actif (tout / abonnements)
//
//  🎯 EXERCICE « Afficher plus » (exo 12 du fichier d'exercices) :
//   cet état `elements` + le total sont EXACTEMENT le terrain de jeu —
//   ajoute un bouton qui fetch la page suivante et ACCUMULE (pattern
//   [...ancien, ...nouveaux]). Voir EXERCICES-PRATIQUE.md.
// ============================================================================

"use client";

import { useEffect, useState } from "react";
import { ElementFilCarte } from "@/components/posts/element-fil";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, Inbox, Users } from "lucide-react";
import { toast } from "sonner";
import type { ElementFil, UtilisateurPublic } from "@/types";

import { useRouter } from "next/navigation";

// Les deux onglets du fil — clé = valeur du paramètre ?filtre= de l'API
type CleOnglet = "tout" | "abonnements";

const ONGLETS: { cle: CleOnglet; label: string }[] = [
  { cle: "tout", label: "Pour toi" },
  { cle: "abonnements", label: "Abonnements" },
];

// La limite doit rester ALIGNÉE avec celle de la page serveur (page.tsx
// charge 20 éléments) : même taille de page partout, sinon des posts
// « glissent » entre les pages et apparaissent en double.
const LIMITE_PAGE = 20;

interface FeedProps {
  // L'utilisateur connecté (transmis jusqu'aux CartePost pour le menu « ... »).
  utilisateur: UtilisateurPublic | null;
  // Les premiers éléments du fil « Pour toi », chargés par le serveur
  elementsInitiaux: ElementFil[];
  totalInit: number;
}

export function Feed({ utilisateur, elementsInitiaux, totalInit }: FeedProps) {
  const router = useRouter();

  // --- États locaux ---
  // elements : ce qui est affiché. Démarre avec les props (données serveur).
  const [elements, setElements] = useState<ElementFil[]>(elementsInitiaux);
  const [total, setTotal] = useState(totalInit);
  const [onglet, setOnglet] = useState<CleOnglet>("tout");
  const [enCours, setEnCours] = useState(false); // spinner du changement d'onglet

  // 🛠 Synchro props → état : useState lit les props au MONTAGE seulement.
  // Quand router.refresh() relance les Server Components, la page redescend
  // de nouvelles props (le fil « Pour toi » frais) — sans ce useEffect,
  // un post fraîchement publié n'apparaîtrait pas sans recharger la page.
  // ⚠️ On ne resynchronise que si on est sur « Pour toi » : les props
  // contiennent toujours le fil GLOBAL (le serveur ne connaît pas l'onglet
  // ouvert côté client) — écraser l'onglet « Abonnements » serait faux.
  useEffect(() => {
    if (onglet === "tout") {
      setElements(elementsInitiaux);
      setTotal(totalInit);
    }
  }, [elementsInitiaux, totalInit, onglet]);

  /**
   * Change d'onglet et charge la liste correspondante.
   * « Pour toi » et « Abonnements » sont deux vues du MÊME fil : on fetch
   * /api/posts avec le filtre voulu (le serveur fait la fusion + le tri).
   */
  async function changerOnglet(nouveau: CleOnglet) {
    if (nouveau === onglet || enCours) return; // déjà actif ou chargement en cours

    const ancien = onglet;
    setOnglet(nouveau); // l'onglet change immédiatement (feedback visuel)
    setEnCours(true);
    try {
      const reponse = await fetch(`/api/posts?filtre=${nouveau}&limite=${LIMITE_PAGE}`, {
        credentials: "include", // le cookie JWT (le filtre « abonnements » en a besoin)
      });
      const donnees = await reponse.json();
      if (!reponse.ok || !donnees.ok) {
        throw new Error(donnees.message ?? "Erreur");
      }
      // REMPLACEMENT (pas accumulation) : on change de VUE du fil
      setElements(donnees.donnees.elements);
      setTotal(donnees.donnees.total);
    } catch {
      toast.error("Impossible de charger ce fil. Réessaie.");
      setOnglet(ancien); // retour à l'onglet précédent : rien n'a été perdu
    } finally {
      setEnCours(false);
    }
  }

  /**
   * Actualise le fil courant : router.refresh() demande à Next.js de
   * re-exécuter les Server Components → les props sont fraîches → le
   * useEffect ci-dessus resynchronise l'état. (Sur l'onglet
   * « Abonnements », on re-fetch directement, car le refresh serveur ne
   * renvoie que le fil global.)
   */
  async function actualiser() {
    setEnCours(true);
    try {
      if (onglet === "abonnements") {
        const reponse = await fetch(`/api/posts?filtre=abonnements&limite=${LIMITE_PAGE}`, {
          credentials: "include",
        });
        const donnees = await reponse.json();
        if (donnees.ok) {
          setElements(donnees.donnees.elements);
          setTotal(donnees.donnees.total);
        } else {
          throw new Error();
        }
      } else {
        router.refresh(); // les props repassent → useEffect → état à jour
      }
      toast.success("Fil actualisé");
    } catch {
      toast.error("Erreur réseau");
    } finally {
      // Petit délai pour que le spinner reste perceptible pendant le refresh
      setTimeout(() => setEnCours(false), 500);
    }
  }

  return (
    <div>
      {/* En-tête sticky : titre + onglets + bouton actualiser */}
      <div className="sticky top-14 z-30 backdrop-blur bg-background/80 border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-bold">Fil d&apos;actualité</h1>
          <Button variant="ghost" size="sm" onClick={actualiser} disabled={enCours} className="gap-1.5">
            {enCours ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Actualiser</span>
          </Button>
        </div>

        {/* Les onglets — flex-1 : chaque onglet prend la moitié de la largeur.
            estActif : texte + trait teal en bas (même style que les onglets
            du profil — BandeauProfil — pour rester cohérent dans toute l'app) */}
        <nav className="flex">
          {ONGLETS.map((o) => {
            const estActif = onglet === o.cle;
            return (
              <button
                key={o.cle}
                onClick={() => changerOnglet(o.cle)}
                className={`relative flex-1 py-2.5 text-sm font-medium transition-colors ${
                  estActif
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {o.label}
                {/* Trait de soulignement sous l'onglet actif */}
                {estActif && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Voile de chargement pendant un changement d'onglet */}
      {enCours && (
        <div className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Chargement du fil…
        </div>
      )}

      {/* Liste des éléments (posts + reposts) */}
      {!enCours && elements.length === 0 ? (
        // État vide : le message dépend de l'onglet actif
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
          <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            {onglet === "abonnements" ? (
              <Users className="h-8 w-8 text-muted-foreground" />
            ) : (
              <Inbox className="h-8 w-8 text-muted-foreground" />
            )}
          </div>

          {onglet === "abonnements" ? (
            <>
              <h2 className="text-lg font-semibold mb-1">Ton fil Abonnements est vide</h2>
              <p className="text-sm text-muted-foreground max-w-sm">
                Suis des personnes depuis leur profil et leurs publications apparaîtront ici.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-lg font-semibold mb-1">Aucune publication dans Wakhtâane pour l&apos;instant</h2>
              <p className="text-sm text-muted-foreground max-w-sm">
                Sois le premier à partager quelque chose !
              </p>
            </>
          )}
        </div>
      ) : (
        <div>
          {elements.map((element) => (
            // key : l'id du post SOIT l'id du reposteur pour un repost —
            // deux reposts du même post par des gens différents coexistent.
            <ElementFilCarte
              key={element.type === "repost" ? `rp-${element.reposteur.id}-${element.post.id}` : element.post.id}
              element={element}
              utilisateur={utilisateur}
            />
          ))}

          {/* Pied du feed : info nombre total d'éléments */}
          <div className="py-8 text-center text-sm text-muted-foreground">
            {total} élément{total > 1 ? "s" : ""} au total
            {/* 🎯 EXERCICE (exo 12) : le bouton « Afficher plus » se place
                ICI — visible seulement quand elements.length < total.
                Voir EXERCICES-PRATIQUE.md, le squelette t'attend. */}
          </div>
        </div>
      )}
    </div>
  );
}
