import type { LucideIcon } from "lucide-react"

import { Card } from "@/components/ui/card"
import { Sparkline } from "@/components/portal-ui/sparkline"
import { cn } from "cn"

/**
 * A figure of a dashboard (Figma: 332x160 in a four-column row, 16px gaps).
 * Label, optional icon tile, the value, then a note and an optional trend line.
 */
export function StatCard({
  label,
  value,
  note,
  icon: Icon,
  trend,
  tone = "primary",
  className,
}: {
  label: string
  value: string | number
  /** The line under the value, for example "24% vs last month". */
  note?: string
  icon?: LucideIcon
  trend?: number[]
  /** `primary` for good news and plain figures, `muted` for neutral notes. */
  tone?: "primary" | "muted" | "success"
  className?: string
}) {
  return (
    <Card size="sm" className={cn("justify-between gap-1", trend && "sm:min-h-36", className)}>
      <div className="flex items-start justify-between gap-3 px-(--card-spacing)">
        <p className="min-w-0 text-xs leading-4 font-medium text-muted-foreground sm:text-[13px] sm:leading-[19.5px]">{label}</p>
        {Icon ? (
          <span className="hidden size-9 shrink-0 sm:flex items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Icon className="size-[18px]" />
          </span>
        ) : null}
      </div>
      <p className="px-(--card-spacing) font-display text-2xl leading-8 sm:text-[28px] sm:leading-9 font-extrabold tracking-[-0.025em] text-foreground">{value}</p>
      <div className="flex items-end justify-between gap-2 px-(--card-spacing) pt-0 sm:pt-1">
        {note ? (
          <p
            className={cn(
              "pt-1 text-[11px] leading-4 font-semibold sm:text-xs",
              tone === "primary" && "text-primary",
              tone === "success" && "text-emerald-600",
              tone === "muted" && "font-normal text-muted-foreground",
            )}
          >
            {note}
          </p>
        ) : (
          <span />
        )}
        {trend ? <Sparkline values={trend} className="hidden sm:block" /> : null}
      </div>
    </Card>
  )
}
