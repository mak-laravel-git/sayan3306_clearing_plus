import { Check } from "lucide-react"

import { cn } from "cn"

/** A horizontal pipeline: done steps are filled, the current one is ringed, the rest are muted. */
export function Stepper({ steps, current, className }: { steps: string[]; current: number; className?: string }) {
  return (
    <ol className={cn("flex w-full items-start", className)}>
      {steps.map((step, index) => {
        const done = index < current
        const active = index === current

        return (
          <li key={step} className="relative flex flex-1 flex-col items-center gap-1.5 text-center">
            {index > 0 ? <span aria-hidden className={cn("absolute top-3 right-1/2 h-0.5 w-full -translate-y-1/2", index <= current ? "bg-primary" : "bg-slate-200")} /> : null}
            <span
              className={cn(
                "relative z-10 flex size-6 items-center justify-center rounded-full border-2 text-[11px] font-bold",
                done && "border-primary bg-primary text-primary-foreground",
                active && "border-primary bg-white text-primary ring-4 ring-primary/15",
                !done && !active && "border-slate-200 bg-white text-slate-400",
              )}
            >
              {done ? <Check className="size-3.5" /> : index + 1}
            </span>
            <span className={cn("text-[11px] leading-4 font-medium", active ? "text-foreground" : "text-muted-foreground")}>{step}</span>
          </li>
        )
      })}
    </ol>
  )
}
