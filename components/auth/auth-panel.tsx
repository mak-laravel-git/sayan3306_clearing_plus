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
    <Card
      className={cn(
        "gap-0 rounded-2xl bg-card py-8 shadow-sm ring-secondary/10",
        // Phones: no floating card, the form sits directly on the white page.
        "max-sm:overflow-visible max-sm:rounded-none max-sm:border-0 max-sm:bg-transparent max-sm:py-0 max-sm:shadow-none max-sm:ring-0",
        className,
      )}
    >
      <CardHeader className="gap-2 px-8 max-sm:px-0 max-sm:pt-0">
        {eyebrow ? <Eyebrow rule={false}>{eyebrow}</Eyebrow> : null}
        <h1 className="font-display text-3xl font-semibold tracking-tight text-secondary sm:text-[2rem]">{title}</h1>
        {description ? (
          <CardDescription className="text-sm leading-6 wrap-anywhere text-muted-foreground">{description}</CardDescription>
        ) : null}
      </CardHeader>
      <CardContent className="mt-6 px-8 max-sm:px-0">{children}</CardContent>
      {footer ? (
        <CardFooter className="mx-8 mt-6 justify-start border-x-0 border-b-0 border-t bg-transparent px-0 pt-5 pb-6 text-sm text-muted-foreground max-sm:mx-0 max-sm:pb-8">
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
