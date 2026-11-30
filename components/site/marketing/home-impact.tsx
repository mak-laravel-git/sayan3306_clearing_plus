"use client"

import { Sprout } from "lucide-react"

import { Eyebrow } from "@/components/site/eyebrow"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { homePage } from "@/content/pages/home"
import type { Route } from "next"
import { Container } from "@/components/site/section"

export function HomeImpact() {
  const { impact } = homePage

  return (
    <section className="bg-[#96A7BD] text-secondary">
      <Container className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-14">
        <SectionReveal kind="scale" className="text-center md:text-left">
          <p className="font-display text-[7.5rem] leading-none font-semibold tracking-tight md:text-[9rem]">
            5<span className="text-white">%</span>
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-wide text-white uppercase">
            <Sprout className="size-3.5" aria-hidden />
            Give Back to Grassroots
          </p>
        </SectionReveal>

        <SectionReveal delay={0.06}>
          <Eyebrow className="text-white">{impact.eyebrow}</Eyebrow>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            {impact.heading}
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-white/95">{impact.lead}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {impact.cards.map((card) => (
              <li
                key={card.title}
                className="rounded-2xl border border-white/20 bg-white/25 px-4 py-3.5 backdrop-blur-sm"
              >
                <p className="text-sm font-semibold text-secondary">{card.title}</p>
                <p className="mt-1 text-xs leading-5 text-secondary/70">{card.description}</p>
              </li>
            ))}
          </ul>
          <Link
            href={impact.href as Route}
            className="mt-6 inline-flex text-sm font-semibold text-secondary hover:underline"
          >
            {impact.cta} →
          </Link>
        </SectionReveal>
      </Container>
    </section>
  )
}
