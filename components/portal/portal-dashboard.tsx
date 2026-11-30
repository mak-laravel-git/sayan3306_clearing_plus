import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

import { cn } from "cn"

export function PortalWelcomeBanner({
  eyebrow,
  title,
  subtitle,
  actions,
  aside,
  className,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  actions?: ReactNode
  aside?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl bg-cp-navy px-6 py-8 text-white md:px-8",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(50,34,194,0.35),transparent_50%)]" />
      <div className="relative flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          {eyebrow ? <p className="text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">{eyebrow}</p> : null}
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
          {subtitle ? <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">{subtitle}</p> : null}
          {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {aside}
      </div>
    </div>
  )
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string
  value: string
  hint?: string
  icon?: LucideIcon
}) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
        {Icon ? (
          <span className="flex size-8 items-center justify-center rounded-lg bg-cp-primary/10 text-cp-primary">
            <Icon className="size-4" />
          </span>
        ) : null}
      </div>
      <p className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export function StatCardGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{children}</div>
}

export function DashboardSectionCard({
  title,
  action,
  children,
  className,
}: {
  title: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn("rounded-2xl border border-border/70 bg-card p-5 shadow-sm md:p-6", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold tracking-tight">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function ActivityFeed({
  items,
}: {
  items: { title: string; meta: string; tone?: "default" | "success" | "info" }[]
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={`${item.title}-${item.meta}`} className="flex gap-3">
          <span
            className={cn(
              "mt-1 size-2.5 shrink-0 rounded-full",
              item.tone === "success" && "bg-emerald-500",
              item.tone === "info" && "bg-cp-primary",
              (!item.tone || item.tone === "default") && "bg-muted-foreground/40",
            )}
          />
          <div>
            <p className="text-sm font-medium text-foreground">{item.title}</p>
            <p className="text-xs text-muted-foreground">{item.meta}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
