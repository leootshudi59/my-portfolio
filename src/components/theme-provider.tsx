"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// Au lieu d'importer le type depuis un dossier qui n'existe plus,
// on demande à React de récupérer les props directement depuis le composant.
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}