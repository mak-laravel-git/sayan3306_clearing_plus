"use client"

import { Eyebrow } from "@/components/site/eyebrow"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { cn } from "cn"

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
  light,
}: {
  eyebrow?: string
  title: string
  lead?: string
  className?: string
  light?: boolean
}) {
  return (
    <SectionReveal className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <Eyebrow className={light ? "text-white/70" : undefined}>{eyebrow}</Eyebrow>
      ) : null}
      <h2
        className={cn(
          "font-display mt-3 text-3xl font-semibold tracking-tight md:text-4xl",
          light ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p className={cn("mt-3 text-base leading-7", light ? "text-white/75" : "text-secondary/70")}>{lead}</p>
      ) : null}
    </SectionReveal>
  )
}
