"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

/**
 * next-themes puts a small inline script in the page so the theme is set
 * before the first paint. React 19 warns about any script it renders on the
 * client, in development only; the script itself runs fine from the server
 * HTML. This drops just that one dev warning so real errors stay visible.
 * (next-themes 0.4.6 is the latest release and has no fix yet.)
 */
if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") {
  const original = console.error

  console.error = (...args: unknown[]) => {
    if (typeof args[0] === "string" && args[0].includes("Encountered a script tag while rendering React component")) {
      return
    }

    original(...args)
  }
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
