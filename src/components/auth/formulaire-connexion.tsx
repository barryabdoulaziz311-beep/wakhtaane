// ============================================================================
//  COMPOSANT : FormulaireConnexion
// ----------------------------------------------------------------------------
//  Formulaire de connexion. Envoie les données à POST /api/auth/connexion.
//  Accepte soit l'email soit le pseudo comme identifiant.
//
//  ⚡(v2.12) — bouton œil (Eye/EyeOff) pour afficher/masquer le mot de
//      passe, le même que sur la page inscription (confort + cohérence).
// ============================================================================

"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Logo } from "@/components/layout/logo";
import { Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export function FormulaireConnexion() {
  const router = useRouter();
  const params = useSearchParams();

  const [identifiant, setIdentifiant] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  // ⚡(v2.12) — afficher/masquer le mot de passe (œil)
  const [montrerMotDePasse, setMontrerMotDePasse] = useState(false);

  // Page vers laquelle rediriger après connexion (?suivant=...)
  const redirection = params.get("suivant") || "/";
  
  async function gererSoumission(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnCours(true);
    setErreur(null);

    try {
      const reponse = await fetch("/api/auth/connexion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", //accepte le cookie, important pour le cookie
        body: JSON.stringify({ identifiant, motDePasse }),
      });

      const donnees = await reponse.json();
      if (!reponse.ok || !donnees.ok) {
        setErreur(donnees.message ?? "Erreur de connexion");
        return;
      }

      toast.success(`Bon retour ${donnees.donnees.utilisateur.prenoms} !`);
      router.push(redirection);
      router.refresh();

    } catch {
      setErreur("Impossible de contacter le serveur. Réessaie plus tard.");
    } finally {
      setEnCours(false);
    }
  }


  return (
    <Card className="w-full max-w-md mx-auto shadow-sm">
      <CardHeader className="space-y-3 text-center">
        <Logo taille="lg" avecTexte={false} className="justify-center" />

        <div>
          <CardTitle className="text-2xl">Connexion</CardTitle>
          <CardDescription className="mt-1">
            Connecte-toi pour voir et publier sur Wakhtâane
          </CardDescription>
        </div>
      </CardHeader>

      <form onSubmit={gererSoumission}>
        <CardContent className="space-y-4">
        
          <div className="space-y-1.5">
            <Label htmlFor="identifiant">Email ou Pseudo</Label>
            <Input id="identifiant" value={identifiant}
              onChange={(e) => setIdentifiant(e.target.value)}
              placeholder="awa@example.com ou @awa_diop"
              disabled={enCours}
              required
              autoComplete="username"
            />
          </div>

          {/* ⚡(v2.12) — bouton œil : même pattern que l'inscription
              (icône absolute à droite du champ, type button pour ne pas
              soumettre le formulaire au clic). */}
          <div className="space-y-1.5">
            <Label htmlFor="motDePasse">Mot de passe</Label>
            <div className="relative">
              <Input id="motDePasse" type={montrerMotDePasse ? "text" : "password"}
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                placeholder="••••••••"
                disabled={enCours}
                required
                autoComplete="current-password"
                className="pr-10" // place pour l'œil
              />
              <button
                type="button"
                onClick={() => setMontrerMotDePasse((v) => !v)}
                aria-label={montrerMotDePasse ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {montrerMotDePasse ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Affichage de l'erreur générale */}
          {erreur && (
            <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/10 text-destructive text-sm">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{erreur}</span>
            </div>
          )}

          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="w-full" disabled={enCours}>
              {enCours ? (
                <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Connexion...
                </>
                ) : (
                "Se connecter"
                )}
            </Button>

            <p className="text-sm text-muted-foreground text-center">
              Pas encore de compte ?{" "}
              <Link
                href="/inscription"
                className="text-primary font-medium hover:underline"
              >
                S&apos;inscrire
              </Link>
            </p>
          </CardFooter>

        </CardContent>
      </form>
    </Card>
  )

}