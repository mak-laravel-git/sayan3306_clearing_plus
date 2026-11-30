"use client"

import Image from "next/image"
import { m, useReducedMotion } from "motion/react"

import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { cn } from "cn"

const TAGLINE = "Global Youth Talent, Verified"

export function BrandLogo({
  className,
  showTagline = true,
  priority,
}: {
  className?: string
  showTagline?: boolean
  priority?: boolean
}) {
  const reduce = useReducedMotion()

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        className,
      )}
      aria-label="Clearing+ home"
    >
      <m.span
        className="relative inline-flex size-10 shrink-0 sm:size-11"
        whileHover={reduce ? undefined : { scale: 1.04 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
      >
        <Image
          src="/brand/clearing-plus-mark.png"
          alt=""
          width={58}
          height={56}
          priority={priority}
          className="size-full object-contain"
        />
      </m.span>

      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-[1.0625rem] font-bold tracking-tight text-secondary sm:text-[1.125rem]">
          Clearing<span className="text-primary">+</span>
        </span>
        {showTagline ? (
          <span className="mt-1 truncate text-[0.625rem] font-medium tracking-[0.01em] text-muted-foreground sm:text-[0.6875rem]">
            {TAGLINE}
          </span>
        ) : null}
      </span>
    </Link>
  )
}
