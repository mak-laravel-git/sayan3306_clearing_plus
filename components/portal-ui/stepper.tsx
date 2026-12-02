import { Check } from "lucide-react"

import { cn } from "cn"

/** A pipeline: vertical on phones, horizontal from `sm` up. Done steps are filled, the current one is ringed, the rest are muted. */
export function Stepper({ steps, current, className }: { steps: string[]; current: number; className?: string }) {
  return (
    <ol className={cn("flex w-full flex-col sm:flex-row sm:items-start", className)}>
      {steps.map((step, index) => {
        const done = index < current
        const active = index === current

        return (
          <li
            key={step}
            className="relative flex flex-1 flex-row items-center gap-3 pb-4 last:pb-0 sm:flex-col sm:gap-1.5 sm:pb-0 sm:text-center"
          >
            {index > 0 ? (
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-1/2 left-3 h-full w-0.5 -translate-x-1/2 sm:top-3 sm:right-1/2 sm:bottom-auto sm:left-auto sm:h-0.5 sm:w-full sm:translate-x-0 sm:-translate-y-1/2",
                  index <= current ? "bg-primary" : "bg-slate-200",
                )}
              />
            ) : null}
            <span
              className={cn(
                "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-bold",
                done && "border-primary bg-primary text-primary-foreground",
                active && "border-primary bg-white text-primary ring-4 ring-primary/15",
                !done && !active && "border-slate-200 bg-white text-slate-400",
              )}
            >
              {done ? <Check className="size-3.5" /> : index + 1}
            </span>
            <span className={cn("text-xs leading-4 font-medium sm:text-[11px]", active ? "text-foreground" : "text-muted-foreground")}>{step}</span>
          </li>
        )
      })}
    </ol>
  )
}
