import type { ComponentProps, ReactNode } from "react"

import { Eyebrow } from "@/components/site/eyebrow"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card"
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
    <Card className={cn("gap-0 rounded-3xl bg-card py-8 shadow-xl ring-secondary/10", className)}>
      <CardHeader className="gap-2 px-8">
        {eyebrow ? <Eyebrow rule={false}>{eyebrow}</Eyebrow> : null}
        <h1 className="font-display text-3xl font-semibold tracking-tight text-secondary sm:text-[2rem]">{title}</h1>
        {description ? (
          <CardDescription className="text-sm leading-6 text-secondary/65">{description}</CardDescription>
        ) : null}
      </CardHeader>
      <CardContent className="mt-8 px-8">{children}</CardContent>
      {footer ? (
        <CardFooter className="mt-6 justify-center border-0 bg-transparent pb-8! px-8 pb-0 text-sm [px-8 pb-0 text-sm]:py-0 text-secondary/60">
          {footer}
        </CardFooter>
      ) : null}
    </Card>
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
      className={cn("mt-2 w-full", className)}
      {...props}
    >
      {children}
    </Button>
  )
}
