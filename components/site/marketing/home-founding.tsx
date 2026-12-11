"use client"

import { ArrowRight, Check, Crown } from "lucide-react"

import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { Section } from "@/components/site/section"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { homePage } from "@/content/pages/home"

export function HomeFounding() {
  const { founding } = homePage

  return (
    <Section
      tone="transparent"
      className="bg-white"
      innerClassName="max-w-[1280px] px-4 py-16 md:px-8 lg:py-32"
    >
      <SectionReveal>
        <div className="relative overflow-hidden rounded-[40px] bg-primary px-6 py-12 text-white md:px-16 md:py-16">
          <div
            className="pointer-events-none absolute -top-24 right-[-140px] hidden size-[420px] rounded-full border-[48px] border-white/[0.06] lg:block"
            aria-hidden
          />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_520px] lg:items-center lg:gap-14">
            <div>
              <Badge className="h-7 gap-1.5 bg-white px-3 text-[11px]/[16.5px] font-semibold text-[#0b1d33]">
                <Crown className="size-3.5" aria-hidden />
                {founding.badge}
              </Badge>
              <h2 className="pt-5 font-display text-5xl/[1.03] font-extrabold tracking-[-0.035em] text-white md:text-[56px]/[57.6px]">
                {founding.title}
              </h2>
              <p className="pt-5 text-base/[26px] text-white/70">{founding.lead}</p>
              <div className="flex flex-wrap gap-3 pt-8">
                <PillLink href={founding.primary.href} variant="light" size="pill-lg">
                  {founding.primary.label}
                  <ArrowRight className="size-4" aria-hidden />
                </PillLink>
                <PillLink href={founding.secondary.href} variant="glass" size="pill-lg" className="border-white/30 bg-transparent">
                  {founding.secondary.label}
                </PillLink>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {founding.perks.map((perk) => (
                <li key={perk.title}>
                  <Card className="h-full gap-0 rounded-2xl border-0 bg-[#0b1d33]/30 p-5 text-white shadow-none ring-0">
                    <span className="flex size-6 items-center justify-center rounded-full bg-white text-primary">
                      <Check className="size-3.5" strokeWidth={2.5} aria-hidden />
                    </span>
                    <p className="pt-5 font-display text-[15px]/6 font-bold">{perk.title}</p>
                    <p className="pt-1 text-xs/[18px] text-white/60">{perk.description}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionReveal>
    </Section>
  )
}
