// ============================================================================
//  COMPOSANT : FormulaireInscription
// ----------------------------------------------------------------------------
//  Formulaire d'inscription côté client. Envoie les données à
//  POST /api/auth/inscription. En cas de succès, l'API pose le cookie
//  d'auth et on redirige vers la page demandée (ou /).
//
//  ⚡(v2.12) — DEUX ajouts de confort/sécurité :
//   - un champ « Confirmer le mot de passe » : vérifié EN LOCAL avant
//     l'envoi (les deux mots de passe doivent être identiques — l'API ne
//     connaît jamais ce champ, il n'est pas transmis) ;
//   - un bouton œil (Eye/EyeOff) sur les DEUX champs de mot de passe pour
//     afficher/masquer la saisie — aussi ajouté sur la page connexion.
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
import { Loader2, AlertCircle, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export function FormulaireInscription() {
  const router = useRouter();
  const params = useSearchParams();

  // Etat des champs du formulaire
  const [prenoms, setPrenoms] = useState("");
  const [nom, setNom] = useState("");
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  // ⚡(v2.12) — la confirmation du mot de passe (vérifiée en LOCAL uniquement,
  // ce champ n'est JAMAIS envoyé à l'API)
  const [confirmationMotDePasse, setConfirmationMotDePasse] = useState("");

  // ⚡(v2.12) — afficher/masquer chaque champ de mot de passe (un état par
  // champ : on peut afficher le 1er et garder le 2e masqué, ou l'inverse)
  const [montrerMotDePasse, setMontrerMotDePasse] = useState(false);
  const [montrerConfirmation, setMontrerConfirmation] = useState(false);

  // Etat de l'interface (chargement, erreurs champ par champ)
  const [enCours, setEnCours] = useState(false);
  const [erreurs, setErreurs] = useState<Record<string, string>>({});

  // Page vers laquelle rediriger après inscription (param ?suivant=...)
  const redirection = params.get("suivant") || "/"; //on prend la valeur dans l'url

  /**
   * Gère la soumission du formulaire :
   * 1. Empêche le rechargement de la page (preventDefault)
   * 2. Active l'état "chargement"
   * 3. POST vers /api/auth/inscription
   * 4. Si ok : toast + redirection
   * 5. Si erreur : affiche les erreurs champ par champ
   */
  async function gererSoumission(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // ⚡(v2.12) — VALIDATION LOCALE de la confirmation : avant TOUT envoi,
    // les deux mots de passe doivent être identiques. Si ce n'est pas le
    // cas → message sous le champ, et on s'arrête là (l'API n'est même
    // pas contactée, pas de création de compte à moitié validée).
    if (motDePasse !== confirmationMotDePasse) {
      setErreurs({ confirmation: "Les deux mots de passe ne correspondent pas" });
      return;
    }

    setEnCours(true);
    setErreurs({}); // reset des erreurs précédentes

    try {
      const reponse = await fetch("/api/auth/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // credentials: "include" -> autorise le navigateur à stocker le cookie Set-Cookie
        credentials: "include",

        body: JSON.stringify({
          prenoms,
          nom: nom || undefined, // on envoie undefined si vide (non fourni), il sera null côté API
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

      // SUCCES !
      toast.success(`Bienvenue ${donnees.donnees.utilisateur.prenoms} !`);
      router.push(redirection);
      router.refresh(); // force le rafraîchissement des Serveurs Components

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
              <Input id="prenoms" value={prenoms}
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
              <Input id="nom" value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Diop"
                disabled={enCours}
                autoComplete="family-name"
              />
            </div>
          </div>

          {/* Pseudo -- style @pseudo */}
          <div className="space-y-1.5">
            <Label htmlFor="pseudo">Pseudo *</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                @
              </span>
              <Input id="pseudo"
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
              auto-complete="email"
            />
            {erreurs.email && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {erreurs.email}
              </p>
            )}
          </div>

          {/* Mot de passe
              ⚡(v2.12) — bouton œil pour afficher/masquer la saisie :
              - l'icône est positionnée en absolute DANS le champ (right-3),
                comme le « @ » du pseudo mais à droite ;
              - type={montrerMotDePasse ? "text" : "password"} : le type du
                champ change au clic — "text" montre tout, "password" masque ;
                l'icône affichée est l'INVERSE de l'état (un œil barré quand
                c'est masqué : « clique pour voir ») ;
              - type="button" : sans lui, dans un formulaire, le clic
                soumettrait le formulaire ! */}
          <div className="space-y-1.5">
            <Label htmlFor="motDePasse">Mot de passe *</Label>
            <div className="relative">
              <Input
                id="motDePasse"
                type={montrerMotDePasse ? "text" : "password"}
                value={motDePasse}
                onChange={(e) => {
                  setMotDePasse(e.target.value);
                  // retaper le mot de passe efface l'erreur de confirmation
                  if (erreurs.confirmation) setErreurs({});
                }}
                placeholder="Au moins 6 caractères"
                disabled={enCours}
                required
                autoComplete="new-password"
                minLength={6}
                className="pr-10" // place pour l'œil (sinon le texte passe dessous)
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
            {erreurs.motDePasse && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {erreurs.motDePasse}
              </p>
            )}
          </div>

          {/* Confirmer le mot de passe — ⚡(v2.12) NOUVEAU CHAMP
              Même bouton œil que ci-dessus. La vérification « identique au
              1er champ » se fait en local dans gererSoumission ; l'erreur
              s'affiche ici, sous ce champ (clé « confirmation »). */}
          <div className="space-y-1.5">
            <Label htmlFor="confirmationMotDePasse">Confirmer le mot de passe *</Label>
            <div className="relative">
              <Input
                id="confirmationMotDePasse"
                type={montrerConfirmation ? "text" : "password"}
                value={confirmationMotDePasse}
                onChange={(e) => {
                  setConfirmationMotDePasse(e.target.value);
                  // retaper la confirmation efface l'erreur (on retente !)
                  if (erreurs.confirmation) setErreurs({});
                }}
                placeholder="Retape ton mot de passe"
                disabled={enCours}
                required
                autoComplete="new-password"
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setMontrerConfirmation((v) => !v)}
                aria-label={montrerConfirmation ? "Masquer la confirmation" : "Afficher la confirmation"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                {montrerConfirmation ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {erreurs.confirmation && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {erreurs.confirmation}
              </p>
            )}
          </div>

        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Button
            type="submit"
            className="w-full mt-5"
            disabled={enCours}
            >
            {enCours ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-pulse" />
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