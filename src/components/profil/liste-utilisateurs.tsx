// ============================================================================
//  ⚡(v2.13) COMPOSANT : ListeUtilisateurs — la liste des abonnés/abonnements
// ----------------------------------------------------------------------------
//  LE COMPOSANT DÉMO DU PATTERN « fetch → afficher » (celui que tu réutiliseras
//  pour l'exo 14 « Qui a aimé ? ») :
//
//    1. Le Server Component (la page) passe pseudo + quelle liste ;
//    2. Au montage, on appelle l'API PRÊTE DEPUIS LA v2.2 :
//         GET /api/utilisateurs/[pseudo]/abonnements?liste=abonnes|abonnements
//       → { jeLeSuis, nbAbonnes, nbAbonnements, utilisateurs: [...] }
//    3. chargement → petit message ; erreur → Réessayer ; vide → message ;
//    4. sinon : une ligne par utilisateur (avatar + nom + @pseudo → profil).
//
//  C'était l'exo 11 (« rendre les compteurs du profil cliquables ») — la
//  solution est ici ET en ligne ; sur ta version locale, ce fichier est le
//  MODÈLE à recopier pour l'exo 14.
// ============================================================================

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Users, UserCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { ReponseApi, UtilisateurPublic } from "@/types";

interface ListeUtilisateursProps {
  pseudo: string;                 // le profil visité
  liste: "abonnes" | "abonnements"; // laquelle des deux listes afficher
}

// La réponse de l'API (voir /api/utilisateurs/[pseudo]/abonnements, GET) :
// on n'utilise que `utilisateurs` ici — la page a déjà les compteurs.
interface ReponseListe {
  jeLeSuis: boolean | null;
  nbAbonnes: number;
  nbAbonnements: number;
  utilisateurs?: UtilisateurPublic[];
}

function LigneUtilisateur({ utilisateur }: { utilisateur: UtilisateurPublic }) {
  const nomComplet =
    [utilisateur.prenoms, utilisateur.nom].filter(Boolean).join(" ") ||
    utilisateur.pseudo;
  return (
    <Link
      href={`/profil/${utilisateur.pseudo}`}
      className="flex items-center gap-3 p-4 border-b border-border hover:bg-secondary/40 transition-colors"
    >
      <Avatar className="h-11 w-11 shrink-0">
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

      <div className="flex-1 min-w-0">
        <p className="font-semibold text-[15px] truncate">{nomComplet}</p>
        <p className="text-sm text-muted-foreground truncate">
          @{utilisateur.pseudo}
        </p>
        {utilisateur.bio && (
          <p className="text-sm text-muted-foreground/80 truncate mt-0.5">
            {utilisateur.bio}
          </p>
        )}
      </div>
    </Link>
  );
}

export function ListeUtilisateurs({ pseudo, liste }: ListeUtilisateursProps) {
  const [utilisateurs, setUtilisateurs] = useState<UtilisateurPublic[] | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  const charger = useCallback(async () => {
    setErreur(null);
    try {
      // ⚙️ LA REQUÊTE — note le ?liste= : c'est LUI qui choisit la liste.
      // (credentials : le cookie JWT, pour que l'API sache qui demande —
      //  utile si un jour la réponse s'enrichit de « suivi par moi ? »)
      const reponse = await fetch(
        `/api/utilisateurs/${pseudo}/abonnements?liste=${liste}`,
        { credentials: "include" }
      );
      const donnees: ReponseApi<ReponseListe> = await reponse.json();
      if (!reponse.ok || !donnees.ok || !donnees.donnees) {
        throw new Error(donnees.message ?? "Erreur serveur");
      }
      setUtilisateurs(donnees.donnees.utilisateurs ?? []);
    } catch (e) {
      setErreur(e instanceof Error ? e.message : "Erreur inconnue");
    }
  }, [pseudo, liste]);

  useEffect(() => {
    void charger();
  }, [charger]);

  // --- 1. Chargement ---
  if (utilisateurs === null && !erreur) {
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

  // --- 3. Liste vide (des mots différents selon la liste) ---
  if (utilisateurs !== null && utilisateurs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
        <div className="h-14 w-14 rounded-full bg-secondary flex items-center justify-center mb-3">
          {liste === "abonnes" ? (
            <UserCheck className="h-6 w-6 text-muted-foreground" />
          ) : (
            <Users className="h-6 w-6 text-muted-foreground" />
          )}
        </div>
        <p className="font-semibold">
          {liste === "abonnes"
            ? "Aucun abonné pour l'instant"
            : "Aucun abonnement pour l'instant"}
        </p>
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">
          {liste === "abonnes"
            ? `Quand quelqu'un suivra @${pseudo}, la personne apparaîtra ici.`
            : `Quand @${pseudo} suivra quelqu'un, la personne apparaîtra ici.`}
        </p>
      </div>
    );
  }

  // --- 4. La liste ---
  return (
    <div>
      {utilisateurs!.map((utilisateur) => (
        <LigneUtilisateur key={utilisateur.id} utilisateur={utilisateur} />
      ))}
    </div>
  );
}
