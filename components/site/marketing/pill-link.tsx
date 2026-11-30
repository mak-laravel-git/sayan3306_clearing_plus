"use client"

import type { Route } from "next"
import type { ReactNode } from "react"

import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Button } from "@/components/ui/button"

type Variant = "primary" | "light" | "outline" | "glass" | "ghost"
type Size = "pill" | "pill-lg" | "pill-xl"

const variantMap = {
  primary: "pill",
  light: "pill-light",
  outline: "pill-outline",
  glass: "pill-glass",
  ghost: "pill-ghost",
} as const

export function PillLink({
  href,
  children,
  variant = "primary",
  size = "pill",
  className,
  external,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
  external?: boolean
}) {
  const buttonProps = {
    variant: variantMap[variant],
    size,
    glow: variant === "primary" || variant === "light",
    className,
  } as const
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <Button asChild {...buttonProps}>
        <a href={href} {...(href.startsWith("http") ? { rel: "noopener", target: "_blank" } : {})}>
          {children}
        </a>
      </Button>
    )
  }
  return (
    <Button asChild {...buttonProps}>
      <Link href={href as Route}>{children}</Link>
    </Button>
  )
}
