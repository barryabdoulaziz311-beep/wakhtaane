// ============================================================================
//  ⚡(v2.13) COMPOSANT : ModalAimants — « Qui a aimé cette publication ? »
// ----------------------------------------------------------------------------
//  Une fenêtre (Dialog) qui liste les utilisateurs ayant aimé un post :
//  avatar + nom + @pseudo, chaque ligne mène au profil.
//
//  ⚙️ COMMENT ÇA MARCHE (le pattern « fetch à l'ouverture », à réutiliser) :
//   1. Le parent garde l'état ouvert/fermé (comme le composeur) ;
//   2. À CHAQUE OUVERTURE, le composant interroge l'API
//      GET /api/posts/[id]/aimants → { aimants: UtilisateurPublic[] } ;
//   3. Pendant la requête : petit spinner (chargement…) ;
//   4. En cas d'échec : message d'erreur + bouton « Réessayer » ;
//   5. Liste vide : message dédié. Sinon : les lignes.
//
//  Pourquoi charger à l'OUVERTURE et pas au montage de la page ? Parce que
//  99 % des visites de la page détail n'ouvrent jamais ce modal : on ne
//  paie la requête QUE si l'utilisateur la demande. (C'est le même débat
//  que « charger les commentaires à l'affichage » — la flemme payante.)
//
//  📌 Sur ta version LOCALE, ce composant est volontairement le TERRAIN DE
//     TON EXO 14 : la requête et l'affichage sont à TOI d'écrire (les étapes
//     sont dans EXERCICES-PRATIQUE.md, et la solution tourne en ligne).
// ============================================================================

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ThumbsUp } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { UtilisateurPublic } from "@/types";
import type { ReponseApi } from "@/types";

interface ModalAimantsProps {
  postId: string;
  ouvert: boolean;
  onFermer: () => void;
}

// Une ligne du modal : l'utilisateur qui a aimé (→ son profil)
function LigneAimant({ utilisateur }: { utilisateur: UtilisateurPublic }) {
  const nomComplet =
    [utilisateur.prenoms, utilisateur.nom].filter(Boolean).join(" ") ||
    utilisateur.pseudo;
  return (
    <Link
      href={`/profil/${utilisateur.pseudo}`}
      className="flex items-center gap-3 p-3 -mx-1 rounded-xl hover:bg-secondary/50 transition-colors"
    >
      <Avatar className="h-10 w-10 shrink-0">
        {utilisateur.imageProfil && (
          <AvatarImage src={utilisateur.imageProfil} alt={utilisateur.pseudo} />
        )}
        <AvatarFallback
          style={{ backgroundColor: utilisateur.couleur ?? "#0d9488" }}
          className="text-white font-medium"
        >
          {utilisateur.initiales}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-sm truncate">{nomComplet}</p>
        <p className="text-sm text-muted-foreground truncate">
          @{utilisateur.pseudo}
        </p>
      </div>
      {utilisateur.bio && (
        <p className="hidden sm:block text-xs text-muted-foreground truncate max-w-40">
          {utilisateur.bio}
        </p>
      )}
    </Link>
  );
}

export function ModalAimants({ postId, ouvert, onFermer }: ModalAimantsProps) {
  // Les trois états d'un chargement client : en cours / erreur / les données
  const [aimants, setAimants] = useState<UtilisateurPublic[] | null>(null);
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  // Le fetch — dans un useCallback pour pouvoir le REJOUER (« Réessayer »)
  // sans dupliquer le code. Même squelette que ZoneCommentaires (compare !)
  const charger = useCallback(async () => {
    setEnCours(true);
    setErreur(null);
    try {
      const reponse = await fetch(`/api/posts/${postId}/aimants`, {
        credentials: "include", // le cookie JWT (page détail = connecté ou pas)
      });
      const donnees: ReponseApi<{ aimants: UtilisateurPublic[] }> =
        await reponse.json();
      if (!reponse.ok || !donnees.ok || !donnees.donnees) {
        throw new Error(donnees.message ?? "Erreur serveur");
      }
      setAimants(donnees.donnees.aimants);
    } catch (e) {
      setErreur(e instanceof Error ? e.message : "Erreur inconnue");
    } finally {
      setEnCours(false);
    }
  }, [postId]);

  // À CHAQUE ouverture → on recharge (les likes ont pu changer depuis la
  // dernière fois : les données de 10:00 ne sont pas celles de 10:05).
  // ⚠️ La requête ne part QUE si `ouvert` passe à true — le cleanup
  // annule tout si le modal se referme avant la réponse.
  useEffect(() => {
    if (!ouvert) return;
    void charger();
  }, [ouvert, charger]);

  return (
    <Dialog open={ouvert} onOpenChange={(ouvertChange) => !ouvertChange && onFermer()}>
      <DialogContent className="max-w-sm max-h-[70vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {/* ⚡(v2.13.1) — pouce levé (le jumeau du bouton, avant : un cœur) */}
            <ThumbsUp className="h-4 w-4 fill-rose-500 text-rose-500" />
            Aimé par
          </DialogTitle>
        </DialogHeader>

        {/* 1. Chargement */}
        {enCours && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Chargement…
          </p>
        )}

        {/* 2. Erreur (le serveur a dit non) */}
        {!enCours && erreur && (
          <div className="py-6 text-center">
            <p className="text-sm text-muted-foreground">{erreur}</p>
            <Button variant="outline" size="sm" className="mt-3 rounded-full" onClick={() => void charger()}>
              Réessayer
            </Button>
          </div>
        )}

        {/* 3. Personne n'a encore aimé */}
        {!enCours && !erreur && aimants !== null && aimants.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Personne n&apos;a encore aimé cette publication. Sois la première
            personne à lever le pouce !
          </p>
        )}

        {/* 4. La liste */}
        {!enCours && !erreur && aimants !== null && aimants.length > 0 && (
          <div className="divide-y divide-border">
            {aimants.map((utilisateur) => (
              <LigneAimant key={utilisateur.id} utilisateur={utilisateur} />
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
