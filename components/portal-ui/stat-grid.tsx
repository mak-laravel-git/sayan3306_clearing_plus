import type { ReactNode } from "react"

import { cn } from "cn"

/** The row of figures: four columns on wide screens, 16px apart. */
export function StatGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4", className)}>{children}</div>
}

/** The main row: a wide column and a narrow one (2:1), 24px apart. */
export function SplitGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid gap-6 xl:grid-cols-3 xl:[&>*:first-child]:col-span-2", className)}>{children}</div>
}
