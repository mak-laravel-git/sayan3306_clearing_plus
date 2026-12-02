import type { ComponentProps, ReactNode } from "react"

import { Eyebrow } from "@/components/site/eyebrow"
import { Button } from "@/components/ui/button"
import { cn } from "cn"

export function AuthPanel({
  eyebrow,
  title,
  description,
  children,
  footer,
  className,
}: {
  eyebrow?: string
  title: string
  description?: ReactNode
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <section
      className={cn(
        // Mobile: flat form on the sheet (unchanged feel).
        "max-sm:bg-transparent",
        // Desktop: clear workspace block — no tiny floating card.
        "lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none",
        className,
      )}
    >
      <header className="space-y-2.5">
        {eyebrow ? <Eyebrow rule={false}>{eyebrow}</Eyebrow> : null}
        <h1 className="font-display text-3xl font-semibold tracking-tight text-secondary sm:text-[2rem] lg:text-[2.35rem] lg:leading-[1.15]">
          {title}
        </h1>
        {description ? (
          <p className="max-w-[40ch] text-sm leading-6 wrap-anywhere text-muted-foreground lg:text-[15px] lg:leading-7">
            {description}
          </p>
        ) : null}
      </header>

      <div
        className={cn(
          "mt-7 lg:mt-9",
          // Desktop filled inputs — visibly different from the old thin outline fields.
          "auth-fields lg:[&_[data-slot=input]]:h-12 lg:[&_[data-slot=input]]:rounded-xl lg:[&_[data-slot=input]]:border-border lg:[&_[data-slot=input]]:bg-muted lg:[&_[data-slot=input]]:px-4 lg:[&_[data-slot=input]]:shadow-none",
          "lg:[&_[data-slot=input]]:focus-visible:border-ring lg:[&_[data-slot=input]]:focus-visible:bg-card",
          "lg:[&_label]:text-sm lg:[&_label]:font-semibold lg:[&_label]:text-secondary",
        )}
      >
        {children}
      </div>

      {footer ? (
        <div className="mt-7 border-t border-border/80 pt-5 text-sm text-muted-foreground lg:mt-9 lg:pt-6">
          {footer}
        </div>
      ) : null}
    </section>
  )
}

export function AuthSubmitButton({
  children,
  busy,
  className,
  disabled,
  ...props
}: Omit<ComponentProps<typeof Button>, "variant" | "size" | "asChild"> & { busy?: boolean }) {
  return (
    <Button
      type="submit"
      variant="pill"
      size="pill-lg"
      glow
      disabled={busy || disabled}
      className={cn("mt-3 w-full lg:mt-4 lg:h-12 lg:text-[15px]", className)}
      {...props}
    >
      {children}
    </Button>
  )
}
