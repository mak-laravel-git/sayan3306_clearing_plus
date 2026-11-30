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
    <Card size="sm" className={cn("min-h-40 gap-0", className)}>
      <div className="flex items-start justify-between gap-3 px-(--card-spacing)">
        <p className="text-[13px] leading-[19.5px] font-medium text-muted-foreground">{label}</p>
        {Icon ? (
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Icon className="size-[18px]" />
          </span>
        ) : null}
      </div>
      <p className="px-(--card-spacing) pt-2 font-display text-[28px] leading-[42px] font-extrabold tracking-[-0.025em] text-foreground">{value}</p>
      <div className="flex items-end justify-between gap-2 px-(--card-spacing) pt-1">
        {note ? (
          <p
            className={cn(
              "pt-1 text-xs leading-4 font-semibold",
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
        {trend ? <Sparkline values={trend} /> : null}
      </div>
    </Card>
  )
}
