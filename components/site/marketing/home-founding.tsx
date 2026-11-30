"use client"

import { Check, Crown } from "lucide-react"

import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { Container } from "@/components/site/section"

export function HomeFounding() {
  const { founding } = homePage

  return (
    <section className="bg-white">
      <Container>
        <SectionReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#3021C7] px-6 py-10 text-white md:px-10 md:py-12">
            <div
              className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full border border-white/10 md:size-[28rem]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute top-8 -right-8 size-48 rounded-full border border-white/10 md:size-72"
              aria-hidden
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-secondary">
                  <Crown className="size-3.5 text-[#3021C7]" aria-hidden />
                  {founding.badge}
                </p>
                <h2 className="font-display mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
                  {founding.title}
                </h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-white/80">{founding.lead}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <PillLink href={founding.primary.href} variant="light">
                    {founding.primary.label} →
                  </PillLink>
                  <PillLink href={founding.secondary.href} variant="outline">
                    {founding.secondary.label}
                  </PillLink>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {founding.perks.map((perk) => (
                  <li
                    key={perk.title}
                    className="rounded-2xl border border-white/10 bg-[#1A148A]/45 p-4 backdrop-blur-sm"
                  >
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <span className="flex size-5 items-center justify-center rounded-full bg-white/15">
                        <Check className="size-3" strokeWidth={2.5} aria-hidden />
                      </span>
                      {perk.title}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-white/70">{perk.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  )
}
