import type { ReactNode } from "react"

/** The heading of a dashboard page: title, one line of context and the page actions on the right. */
export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
}: {
  title: string
  description?: string
  eyebrow?: string
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-1">
        {eyebrow ? <p className="text-[10.5px] leading-[15.75px] font-bold tracking-[0.14em] text-muted-foreground uppercase">{eyebrow}</p> : null}
        <h2 className="font-display text-2xl leading-8 font-extrabold tracking-tight text-slate-900">{title}</h2>
        {description ? <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  )
}
