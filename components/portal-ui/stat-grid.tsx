import type { ReactNode } from "react"

import { cn } from "cn"

/** The row of figures: as many columns as fit (never an empty cell), 16px apart. */
export function StatGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]", className)}>{children}</div>
}

/** The main row: a wide column and a fixed 18rem side column, 24px apart. */
export function SplitGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]", className)}>{children}</div>
}
