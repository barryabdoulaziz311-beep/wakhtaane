// ============================================================================
//  COMPOSANT : BarreLaterale — sidebar droite (visible sur desktop)
// ----------------------------------------------------------------------------
//  Contenu :
//   - Bouton "Publier" (ouvre le modal de publication)
//   - Carte de bienvenue (placeholder, sera remplacée par des widgets plus tard)
//
//  Visible uniquement sur desktop (lg = 1024px et plus)
//  Sur mobile, le bouton + dans la BarreHaute remplit la même fonction
// ============================================================================

"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Sparkles } from "lucide-react";

interface BarreLateraleProps {
  onOuvrirModal: () => void; // callback pour ouvrir le modal de publication
}


export function BarreLaterale1 ({ onOuvrirModal }: BarreLateraleProps) {
  return (
    // hidden lg:block : caché sur mobile, visible sur desktop
    // w-72 : largeur fixe de 288px
    // shrink-0 : ne rétrécit pas (le feed prend l'espace restant)
    // pl-4 : padding-left pour séparer du feed
    <aside className="hidden lg:block w-52 shrink-0 py-4 pl-4">
      {/* sticky top-14 : reste collé sous la barre haute (h-14 = 56px) */}
      <div className="sticky top-14 space-y-4">
        <Button onClick={onOuvrirModal}
          className="w-full rounded-full" size="lg"
        >
          <Plus className="h-5 w-5 mr-2" />
          Publier (binde)
        </Button>

        {/* Carte de bienvenue (placeholder) */}
        <Card>
          <CardContent className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-10 w-10 text-amber-500" />
              <h3 className="font-semibold text-sm">Nûngui lay térou (Bienvenue) si sa appli Wakhtâane.</h3>
            </div>
          </CardContent>
        </Card>
      </div>
    </aside>
  )
}