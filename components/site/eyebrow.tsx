import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "cn"

const eyebrowVariants = cva(
  "inline-flex items-center gap-2.5 text-[11px]/[16.5px] font-bold tracking-[0.2em] uppercase",
  {
    variants: {
      tone: {
        primary: "text-primary",
        light: "text-white/70",
        muted: "text-muted-foreground",
        mist: "text-[#8CA2BC]",
      },
      size: {
        default: "",
        figma: "text-[11px]/[16.5px] font-bold tracking-[0.2em] before:w-7",
      },
      rule: { true: "before:inline-block before:h-px before:w-7 before:shrink-0 before:bg-current", false: "" },
    },
    defaultVariants: { tone: "primary", rule: true, size: "default" },
  },
)

export function Eyebrow({
  className,
  tone,
  rule,
  size,
  ...props
}: React.ComponentProps<"p"> & VariantProps<typeof eyebrowVariants>) {
  return <p className={cn(eyebrowVariants({ tone, rule, size }), className)} {...props} />
}
