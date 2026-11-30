import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "cn"

const eyebrowVariants = cva(
  "inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] uppercase",
  {
    variants: {
      tone: {
        primary: "text-primary",
        light: "text-white/70",
        muted: "text-muted-foreground",
      },
      rule: { true: "before:inline-block before:h-px before:w-5 before:shrink-0 before:bg-current", false: "" },
    },
    defaultVariants: { tone: "primary", rule: true },
  },
)

export function Eyebrow({
  className,
  tone,
  rule,
  ...props
}: React.ComponentProps<"p"> & VariantProps<typeof eyebrowVariants>) {
  return <p className={cn(eyebrowVariants({ tone, rule }), className)} {...props} />
}
