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
          "font-display mt-4 text-4xl/[1.03] font-extrabold tracking-[-0.035em] md:text-5xl",
          light ? "text-white" : "text-[#0b1d33]",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p className={cn("mt-5 text-base/6", light ? "text-white/75" : "text-[#45556C]")}>{lead}</p>
      ) : null}
    </SectionReveal>
  )
}
