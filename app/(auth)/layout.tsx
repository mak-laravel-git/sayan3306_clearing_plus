import type { Metadata } from "next"
import type { ReactNode } from "react"

import { AuthShell } from "@/components/auth/auth-shell"

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

/**
 * Stays static: reading the session here would render every auth page per
 * request. Proxy sends signed-in visitors to their portal instead.
 */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthShell>{children}</AuthShell>
}
