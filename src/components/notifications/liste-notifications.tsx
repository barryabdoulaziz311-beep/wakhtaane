// ============================================================================
//  ⚡(v2.13) COMPOSANT : ListeNotifications — le contenu de /notifications
// ----------------------------------------------------------------------------
//  La page des notifications, côté CLIENT (elle fetch l'API, comme
//  ZoneCommentaires — compare les deux, c'est le même squelette) :
//
//    chargement…  →  requête GET /api/notifications
//                →  affichage des lignes (avatar de l'acteur, phrase selon
//                   le type, extrait, date relative)
//                →  POST /api/notifications/lecture (« tout est lu »)
//
//  LA PHRASE N'EST PAS EN BDD : on stocke type + acteur + liens, et c'est
//  ICI que « like » devient « a aimé ta publication ». Changer un mot de
//  la phrase = zéro migration (si le texte était en BDD, il faudrait
//  réécrire toutes les lignes existantes pour changer un mot !).
// ============================================================================

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Bell, ThumbsUp, MessageCircle, Repeat2, Quote, UserPlus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { NotificationAffichable, ReponseApi } from "@/types";

// Date relative (« il y a 5 min ») — la même partout dans l'app. Un jour,
// elle finira dans src/lib/utils.ts, promis.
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

// L'icône de chaque type (un petit visuel aide l'œil à trier, comme X)
function iconePourType(type: NotificationAffichable["type"]) {
  switch (type) {
    case "like": // ⚡(v2.13.1) — pouce levé (le jumeau du bouton ❤️→👍)
      return { icone: ThumbsUp, classe: "text-rose-500" };
    case "commentaire":
      return { icone: MessageCircle, classe: "text-primary" };
    case "repost":
      return { icone: Repeat2, classe: "text-green-500" };
    case "citation":
      return { icone: Quote, classe: "text-amber-500" };
    case "abonnement":
      return { icone: UserPlus, classe: "text-primary" };
  }
}

// La phrase de chaque type. Le commentaire d'une RÉPONSE est annoncé
// autrement (le lien commentaireId l'a distingué côté serveur… en fait
// on garde simple : « a commenté ta publication » convient aux deux, et
// l'extrait du commentaire montre le texte réel).
function phrasePourType(type: NotificationAffichable["type"]): string {
  switch (type) {
    case "like":        return "a aimé ta publication";
    case "commentaire": return "a commenté ta publication";
    case "repost":      return "a repartagé ta publication";
    case "citation":    return "a cité ta publication";
    case "abonnement":  return "s'est abonné à toi";
  }
}

// Où mène le clic : le post concerné, ou le profil de l'acteur (abonnement)
function lienPourType(notification: NotificationAffichable): string {
  if (notification.post) return `/post/${notification.post.id}`;
  return `/profil/${notification.acteur.pseudo}`;
}

function LigneNotification({
  notification,
}: {
  notification: NotificationAffichable;
}) {
  const acteur = notification.acteur;
  const nomComplet =
    [acteur.prenoms, acteur.nom].filter(Boolean).join(" ") || acteur.pseudo;
  const { icone: Icone, classe: classeIcone } = iconePourType(notification.type);

  // L'extrait : le texte du post concerné, ou celui du commentaire écrit
  const extraitSource =
    notification.commentaire?.contenu ?? notification.post?.contenu ?? null;
  const extrait =
    extraitSource && extraitSource.length > 80
      ? extraitSource.slice(0, 80).trimEnd() + "…"
      : extraitSource;

  return (
    <Link
      href={lienPourType(notification)}
      className={`flex items-start gap-3 p-4 border-b border-border transition-colors hover:bg-secondary/40 ${
        notification.lu ? "" : "bg-primary/5"
      }`}
    >
      {/* L'icône du type (pouce levé, bulle, flèches…) — repère visuel rapide */}
      <span className={`mt-0.5 shrink-0 ${classeIcone}`}>
        <Icone className="h-4 w-4" />
      </span>

      {/* L'avatar de l'acteur (celui qui a fait l'action) */}
      <Avatar className="h-10 w-10 shrink-0">
        {acteur.imageProfil && (
          <AvatarImage src={acteur.imageProfil} alt={acteur.pseudo} />
        )}
        <AvatarFallback
          style={{ backgroundColor: acteur.couleur ?? "#0d9488" }}
          className="text-white font-medium"
        >
          {acteur.initiales}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        {/* La phrase : « Awa Ndiaye a aimé ta publication » */}
        <p className="text-[15px] leading-snug">
          <span className="font-semibold">{nomComplet}</span>{" "}
          <span className="text-muted-foreground">
            {phrasePourType(notification.type)}
          </span>
        </p>

        {/* L'extrait du post/commentaire (gris, italique — l'aperçu) */}
        {extrait && (
          <p className="mt-0.5 text-sm text-muted-foreground italic truncate">
            « {extrait} »
          </p>
        )}

        <time
          dateTime={notification.createdAt}
          className="mt-0.5 block text-xs text-muted-foreground"
        >
          {formaterDateRelative(notification.createdAt)}
        </time>
      </div>

      {/* Le point des non-lues (le même que sur X : un cercle à droite) */}
      {!notification.lu && (
        <span
          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
          aria-label="Non lue"
        />
      )}
    </Link>
  );
}

// ----------------------------------------------------------------------------
// Le composant principal
// ----------------------------------------------------------------------------
export function ListeNotifications() {
  const [notifications, setNotifications] = useState<NotificationAffichable[] | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  const charger = useCallback(async () => {
    setErreur(null);
    try {
      // 1. La liste
      const reponse = await fetch("/api/notifications", {
        credentials: "include",
      });
      const donnees: ReponseApi<{
        notifications: NotificationAffichable[];
        nonLues: number;
      }> = await reponse.json();
      if (!reponse.ok || !donnees.ok || !donnees.donnees) {
        throw new Error(donnees.message ?? "Erreur serveur");
      }
      setNotifications(donnees.donnees.notifications);

      // 2. « Tout est lu » : on marque côté serveur PUIS côté affichage
      //    (l'affichage bascule instantanément, le badge de la cloche
      //    suivra à son prochain passage — 30 s max)
      if (donnees.donnees.nonLues > 0) {
        await fetch("/api/notifications/lecture", {
          method: "POST",
          credentials: "include",
        });
      }
      setNotifications((precedentes) =>
        (precedentes ?? donnees.donnees!.notifications).map((n) => ({
          ...n,
          lu: true,
        }))
      );
    } catch (e) {
      setErreur(e instanceof Error ? e.message : "Erreur inconnue");
    }
  }, []);

  useEffect(() => {
    void charger();
  }, [charger]);

  // --- 1. Chargement ---
  if (notifications === null && !erreur) {
    return (
      <p className="py-16 text-center text-sm text-muted-foreground">
        Chargement…
      </p>
    );
  }

  // --- 2. Erreur ---
  if (erreur) {
    return (
      <div className="py-12 text-center">
        <p className="text-sm text-muted-foreground">{erreur}</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-3 rounded-full"
          onClick={() => void charger()}
        >
          Réessayer
        </Button>
      </div>
    );
  }

  // --- 3. Rien à signaler ---
  if (notifications !== null && notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
          <Bell className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="font-semibold">Aucune notification pour l&apos;instant</p>
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">
          Quand quelqu&apos;un aimera, commentera ou repartagera tes
          publications — ou s&apos;abonnera à toi — ça s&apos;affichera ici.
        </p>
      </div>
    );
  }

  // --- 4. La liste ---
  return (
    <div>
      {notifications!.map((notification) => (
        <LigneNotification
          key={notification.id}
          notification={notification}
        />
      ))}
    </div>
  );
}
