import { cn } from "cn"

/** Marketing overline: short horizontal rule + uppercase label */
export function SectionEyebrow({
  children,
  className,
}: {
  children: string
  className?: string
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-cp-primary uppercase",
        className,
      )}
    >
      <span className="inline-block h-px w-5 shrink-0 bg-current" aria-hidden />
      {children}
    </p>
  )
}
