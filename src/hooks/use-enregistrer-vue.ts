// ============================================================================
//  ⚡(v2.8)  HOOK : useEnregistrerVue — compter une vue quand le post est VU
// ----------------------------------------------------------------------------
//  « Voir » un post, c'est quoi ? (la définition retenue, la même que X)
//    → la carte du post reste affichée à l'écran (à au moins 50 %)
//      PENDANT 1 seconde. Pas besoin de cliquer : voir suffit.
//    → ouvrir la page de détail /post/[id] compte aussi : le post y est
//      affiché, donc ce même hook s'y déclenche naturellement.
//
//  COMMENT ÇA MARCHE :
//   1. le hook renvoie une REF à poser sur l'élément <article> du post ;
//   2. un IntersectionObserver surveille la visibilité de l'élément ;
//   3. visible → un minuteur d'1 seconde démarre ; si la carte SORT de
//      l'écran avant la fin, le minuteur s'annule (un post traversé en
//      vol n'est pas une vue) ;
//   4. à l'expiration → POST /api/posts/[id]/vue : c'est le SERVEUR qui
//      décide si c'est une première vue (incrémente) ou un doublon (rien).
//
//  DEUX GARDE-FOUS CÔTÉ CLIENT (pour ne pas spammer l'API) :
//   - sessionStorage « wakhtaane:vue:<postId> » : une fois la requête
//     envoyée pour ce post dans CETTE session, on n'y revient plus.
//     (Le serveur dédoublonne de toute façon via VuePost — c'est juste de
//      l'économie de requêtes, pas la garantie.)
//   - activer: false quand personne n'est connecté : les vues anonymes
//     ne sont pas comptées (voir le modèle VuePost dans schema.prisma).
//
//  Le hook renvoie AUSSI le compteur à jour : l'API répond avec la valeur
//  exacte de Post.vues → on l'affiche à la place du chiffre initial.
//  Même philosophie que useAimerPost : le serveur est la source de vérité.
// ============================================================================

"use client";

import { useEffect, useRef, useState } from "react";

interface OptionsUseEnregistrerVue {
  postId: string;
  nbVuesInitial: number; // post.nbVues ?? 0
  activer: boolean;      // false → visiteur non connecté : on ne compte rien
}

export function useEnregistrerVue({
  postId,
  nbVuesInitial,
  activer,
}: OptionsUseEnregistrerVue) {
  // La ref à poser sur l'élément qui représente le post (l'<article>)
  const refElement = useRef<HTMLElement | null>(null);
  // Le compteur affiché — initialisé depuis le serveur, mis à jour par l'API
  const [nbVues, setNbVues] = useState(nbVuesInitial);

  useEffect(() => {
    // Pas d'utilisateur connecté (ou rendu serveur) → rien à observer
    if (!activer) return;

    // Garde-fou n°1 : déjà envoyé pendant cette session → on s'arrête là.
    // (try/catch : sessionStorage peut être bloqué en navigation privée
    //  stricte — dans ce cas on envoie quand même, le serveur dédoublonne.)
    const cleSession = `wakhtaane:vue:${postId}`;
    try {
      if (sessionStorage.getItem(cleSession)) return;
    } catch {
      /* sessionStorage indisponible → on continue */
    }

    const element = refElement.current;
    if (!element) return;

    let minuteur: ReturnType<typeof setTimeout> | null = null;
    let envoyee = false;

    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (entree.isIntersecting) {
            // Visible → on LANCE le chrono d'1 seconde (s'il ne tournait pas)
            if (!minuteur) {
              minuteur = setTimeout(envoyerVue, 1000);
            }
          } else if (minuteur) {
            // Sortie d'écran avant la fin de la seconde → chrono annulé
            clearTimeout(minuteur);
            minuteur = null;
          }
        }
      },
      { threshold: 0.5 } // « visible » = au moins 50 % de la carte à l'écran
    );

    async function envoyerVue() {
      if (envoyee) return;
      envoyee = true;
      observateur.disconnect(); // une vue par montage, on arrête d'observer

      // Garde-fou n°2 : on marque AVANT la requête. Même si elle échoue
      // (réseau coupé), on ne réessaiera pas de la session : une vue
      // ratée n'a pas à se transformer en machine à requêtes.
      try {
        sessionStorage.setItem(cleSession, "1");
      } catch {
        /* idem : pas bloquant */
      }

      try {
        const reponse = await fetch(`/api/posts/${postId}/vue`, {
          method: "POST",
          credentials: "include", // le cookie JWT, comme pour le like
        });
        const donnees = await reponse.json();
        // Le serveur renvoie le compteur EXACT → on affiche la vérité
        if (
          reponse.ok &&
          donnees.ok &&
          typeof donnees.donnees?.vues === "number"
        ) {
          setNbVues(donnees.donnees.vues);
        }
      } catch {
        /* réseau indisponible : silencieux — une vue n'a pas à alerter */
      }
    }

    observateur.observe(element);

    // Nettoyage au démontage (changement d'onglet du feed, etc.)
    return () => {
      observateur.disconnect();
      if (minuteur) clearTimeout(minuteur);
    };
  }, [postId, activer]);

  return { refVue: refElement, nbVues };
}
