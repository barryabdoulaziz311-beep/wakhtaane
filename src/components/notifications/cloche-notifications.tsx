// ============================================================================
//  ⚡(v2.13) COMPOSANT : ClocheNotifications — l'icône 🔔 de la barre haute
// ----------------------------------------------------------------------------
//  CE QU'ELLE FAIT :
//   1. Au montage (et toutes les 30 s), elle interroge GET /api/notifications
//      → elle n'en garde que `nonLues` (le nombre de notifications non lues) ;
//   2. Si nonLues > 0 → un badge rouge affiche le compte (99+ au-delà de 99) ;
//   3. Le clic → la page /notifications (la liste complète).
//
//  POURQUOI UN « POLLING » (une requête toutes les 30 s) ET PAS PLUS MALIN ?
//   La version simple : le client DEMANDE régulièrement. La version pro :
//   WebSocket / Server-Sent Events — le serveur PREVIENT le client en temps
//   réel, zéro requête inutile. C'est une évolution possible (elle est
//   décrite dans LISEZ-MOI-V2.13.md) — pour une beta à quelques utilisateurs,
//   1 requête légère toutes les 30 s est invisible et ultra simple.
//
//  (Le composant ne s'affiche que pour les connectés : il est placé dans la
//   BarreHaute, qui n'est rendue que lorsqu'on est connecté.)
// ============================================================================

"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ReponseApi } from "@/types";

export function ClocheNotifications() {
  const router = useRouter();
  const [nonLues, setNonLues] = useState(0);

  // La requête légère : on ne garde que le compte (la page /notifications,
  // elle, récupère la liste complète). useCallback → une seule définition,
  // réutilisable par l'effet et par l'intervalle.
  const rafraichir = useCallback(async () => {
    try {
      const reponse = await fetch("/api/notifications", {
        credentials: "include", // le cookie JWT dit QUI demande
      });
      if (!reponse.ok) return; // silencieux : une cloche muette ne casse rien
      const donnees: ReponseApi<{ nonLues: number }> = await reponse.json();
      if (donnees.ok && donnees.donnees) {
        setNonLues(donnees.donnees.nonLues);
      }
    } catch {
      // hors-ligne ? on garde l'ancienne valeur — pas de drame
    }
  }, []);

  useEffect(() => {
    // 1er appel au montage, puis toutes les 30 s. Le return du useEffect
    // nettoie l'intervalle au démontage (sinon la cloche continuerait de
    // interroger en arrière-plan après avoir quitté la page).
    void rafraichir();
    const interval = setInterval(() => void rafraichir(), 30_000);
    return () => clearInterval(interval);
  }, [rafraichir]);

  // Affichage du badge : « 5 », « 42 », ou « 99+ » (comme toutes les cloches)
  const badge =
    nonLues === 0 ? null : nonLues > 99 ? "99+" : String(nonLues);

  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative shrink-0"
      aria-label={
        nonLues > 0
          ? `Notifications (${nonLues} non lues)`
          : "Notifications"
      }
      onClick={() => router.push("/notifications")}
    >
      <Bell className="h-5 w-5" />
      {/* Le badge : un point rouge avec le compte, chevauchant le coin
          haut-droit de la cloche. pointer-events-none : cliquer « à travers »
          lui fait cliquer le bouton, pas le badge. */}
      {badge && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1
          flex items-center justify-center rounded-full bg-red-500 text-white
          text-[10px] font-bold leading-none pointer-events-none">
          {badge}
        </span>
      )}
    </Button>
  );
}
