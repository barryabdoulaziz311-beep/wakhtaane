// ============================================================================
//  COMPOSANT : FormulaireInscription
// ----------------------------------------------------------------------------
//  Formulaire d'inscription côté client. Envoie les données à
//  POST /api/auth/inscription. En cas de succès, l'API pose le cookie
//  d'auth et on redirige vers la page demandée (ou /).
//
//  Points pédagogiques :
//    - useState pour chaque champ + états de chargement/erreur
//    - fetch POST avec credentials: "include" (pour les cookies)
//    - router.push() pour la redirection côté client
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
import { Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export function FormulaireInscription() {
  const router = useRouter();
  const params = useSearchParams();

  // État des champs du formulaire
  const [prenoms, setPrenoms] = useState("");
  const [nom, setNom] = useState("");
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  // État de l'interface (chargement, erreurs champ par champ)
  const [enCours, setEnCours] = useState(false);
  const [erreurs, setErreurs] = useState<Record<string, string>>({});

  // Page vers laquelle rediriger après inscription (param ?suivant=...)
  const redirection = params.get("suivant") || "/";

  /**
   * Gère la soumission du formulaire :
   * 1. Empêche le rechargement de la page (preventDefault)
   * 2. Active l'état "chargement"
   * 3. POST vers /api/auth/inscription
   * 4. Si ok : toast + redirection
   * 5. Si erreur : affiche les erreurs champ par champ
   */
  async function gererSoumission(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnCours(true);
    setErreurs({}); // reset des erreurs précédentes

    try {
      const reponse = await fetch("/api/auth/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // credentials: "include" → autorise le navigateur à stocker le cookie Set-Cookie
        credentials: "include",
        body: JSON.stringify({
          prenoms,
          nom: nom || undefined, // on envoie undefined si vide (sera null côté API)
          pseudo,
          email,
          motDePasse,
        }),
      });

      const donnees = await reponse.json();

      if (!reponse.ok || !donnees.ok) {
        // Erreur de validation champ par champ
        if (donnees.erreurs) {
          setErreurs(donnees.erreurs);
        } else {
          // Erreur générale
          toast.error(donnees.message ?? "Erreur lors de l'inscription");
        }
        return;
      }

      // Succès !
      toast.success(`Bienvenue ${donnees.donnees.utilisateur.prenoms} !`);
      router.push(redirection);
      router.refresh(); // force le rafraîchissement des Server Components
    } catch {
      toast.error("Impossible de contacter le serveur. Réessaie plus tard.");
    } finally {
      setEnCours(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-sm">
      <CardHeader className="space-y-3 text-center">
        <Logo taille="lg" avecTexte={false} className="justify-center" />
        <div>
          <CardTitle className="text-2xl">Créer un compte</CardTitle>
          <CardDescription className="mt-1">
            Rejoins Wakhtâane pour partager tes publications
          </CardDescription>
        </div>
      </CardHeader>

      <form onSubmit={gererSoumission}>
        <CardContent className="space-y-4">
          {/* Ligne prénom + nom sur la même ligne (responsive) */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="prenoms">Prénom(s) *</Label>
              <Input
                id="prenoms"
                value={prenoms}
                onChange={(e) => setPrenoms(e.target.value)}
                placeholder="Awa"
                disabled={enCours}
                required
                autoComplete="given-name"
              />
              {erreurs.prenoms && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {erreurs.prenoms}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="nom">Nom</Label>
              <Input
                id="nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Diop"
                disabled={enCours}
                autoComplete="family-name"
              />
            </div>
          </div>

          {/* Pseudo — style @pseudo */}
          <div className="space-y-1.5">
            <Label htmlFor="pseudo">Pseudo *</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                @
              </span>
              <Input
                id="pseudo"
                value={pseudo}
                onChange={(e) => setPseudo(e.target.value)}
                placeholder="awa_diop"
                disabled={enCours}
                required
                className="pl-7"
                autoComplete="username"
              />
            </div>
            {erreurs.pseudo && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {erreurs.pseudo}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="awa@example.com"
              disabled={enCours}
              required
              autoComplete="email"
            />
            {erreurs.email && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {erreurs.email}
              </p>
            )}
          </div>

          {/* Mot de passe */}
          <div className="space-y-1.5">
            <Label htmlFor="motDePasse">Mot de passe *</Label>
            <Input
              id="motDePasse"
              type="password"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              placeholder="Au moins 6 caractères"
              disabled={enCours}
              required
              autoComplete="new-password"
              minLength={6}
            />
            {erreurs.motDePasse && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {erreurs.motDePasse}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button
            type="submit"
            className="w-full"
            disabled={enCours}
          >
            {enCours ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Création en cours...
              </>
            ) : (
              "Créer mon compte"
            )}
          </Button>

          <p className="text-sm text-muted-foreground text-center">
            Déjà un compte ?{" "}
            <Link
              href="/connexion"
              className="text-primary font-medium hover:underline"
            >
              Se connecter
            </Link>
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
