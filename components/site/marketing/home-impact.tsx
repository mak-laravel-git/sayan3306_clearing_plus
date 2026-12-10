"use client"

import { ArrowRight, Sprout } from "lucide-react"
import type { Route } from "next"

import { Eyebrow } from "@/components/site/eyebrow"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { Section } from "@/components/site/section"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { homePage } from "@/content/pages/home"

export function HomeImpact() {
  const { impact } = homePage

  return (
    <Section
      tone="transparent"
      className="bg-mist text-[#0b1d33]"
      innerClassName="grid max-w-[1280px] gap-12 px-4 py-16 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-32"
    >
      <SectionReveal kind="scale" className="lg:col-span-5">
        <p className="font-display text-[140px]/none font-extrabold tracking-[-0.06em] md:text-[220px]/[0.85]">
          5<span className="text-white">%</span>
        </p>
        <Badge className="mt-4 h-7 gap-1.5 bg-[#0b1d33] px-3 text-[11px]/[16.5px] font-semibold text-white">
          <Sprout className="size-3.5" aria-hidden />
          Give Back to Grassroots
        </Badge>
      </SectionReveal>

      <SectionReveal delay={0.06} className="lg:col-span-7">
        <Eyebrow tone="light" className="text-white">
          {impact.eyebrow}
        </Eyebrow>
        <h2 className="pt-4 font-display text-4xl/[1.03] font-extrabold tracking-[-0.035em] text-[#0b1d33] md:text-5xl">
          {impact.heading}
        </h2>
        <p className="pt-5 text-lg/[29.25px] text-white/85">{impact.lead}</p>
        <ul className="grid gap-4 pt-8 sm:grid-cols-3">
          {impact.cards.map((card) => (
            <li key={card.title}>
              <Card className="h-full gap-0 rounded-2xl border border-white/30 bg-white/50 p-5 shadow-none ring-0">
                <p className="text-sm/5 font-bold text-[#0b1d33]">{card.title}</p>
                <p className="pt-1 text-xs/[18px] text-[#457B9C]">{card.description}</p>
              </Card>
            </li>
          ))}
        </ul>
        <Link
          href={impact.href as Route}
          className="mt-8 inline-flex items-center gap-2 text-sm/5 font-semibold text-[#0b1d33] hover:underline"
        >
          {impact.cta}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </SectionReveal>
    </Section>
  )
}
