import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "cn"

const sectionVariants = cva("w-full", {
  variants: {
    tone: {
      default: "bg-background text-foreground",
      card: "bg-card text-foreground",
      navy: "bg-secondary text-white",
      primary: "bg-primary text-primary-foreground",
      transparent: "",
    },
  },
  defaultVariants: { tone: "default" },
})

const innerVariants = cva("mx-auto w-full px-4 md:px-6", {
  variants: {
    size: {
      default: "max-w-7xl py-16 md:py-24",
      sm: "max-w-7xl py-10 md:py-14",
      narrow: "max-w-3xl py-12 md:py-16",
      figma: "max-w-[1280px] py-16 md:px-8 md:py-28",
    },
  },
  defaultVariants: { size: "default" },
})

export function Section({
  tone,
  size,
  className,
  innerClassName,
  children,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof sectionVariants> &
  VariantProps<typeof innerVariants> & { innerClassName?: string }) {
  return (
    <section className={cn(sectionVariants({ tone }), className)} {...props}>
      <div className={cn(innerVariants({ size }), innerClassName)}>{children}</div>
    </section>
  )
}

export function Container({
  as: Comp = "div",
  size,
  className,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof innerVariants> & { as?: React.ElementType }) {
  return <Comp className={cn(innerVariants({ size }), className)} {...props} />
}
