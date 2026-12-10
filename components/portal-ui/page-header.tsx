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
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <div className="min-w-0 flex-1 space-y-1">
        {eyebrow ? <p className="text-[10.5px] leading-[15.75px] font-bold tracking-[0.14em] text-muted-foreground uppercase">{eyebrow}</p> : null}
        <h2 className="font-display text-2xl leading-8 font-extrabold tracking-tight text-slate-900">{title}</h2>
        {description ? <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end sm:pt-1">{actions}</div> : null}
    </div>
  )
}
