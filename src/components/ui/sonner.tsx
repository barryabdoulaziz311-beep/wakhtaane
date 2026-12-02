"use client"

// ⚡(v2.8) — next-themes remplacé par notre FournisseurTheme maison
// (même signature de hook : useTheme() → { theme, setTheme, themeResolu })
import { useTheme } from "@/components/fournisseur-theme"
import { Toaster as Sonner, ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
