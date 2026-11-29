"use client"

import { Leaf } from "lucide-react"

import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { homePage } from "@/content/pages/home"
import type { Route } from "next"

export function HomeImpact() {
  const { impact } = homePage

  return (
    <section className="bg-[#8CA2BC] text-cp-navy">
      <div className="cp-section grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-center">
        <SectionReveal kind="scale" className="text-center md:text-left">
          <p className="font-display text-[7rem] leading-none font-semibold tracking-tight md:text-[8.5rem]">
            5<span className="text-white">%</span>
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-cp-navy px-3 py-1.5 text-xs font-semibold text-white">
            <Leaf className="size-3.5" aria-hidden />
            Give Back to Grassroots
          </p>
        </SectionReveal>

        <SectionReveal delay={0.06}>
          <p className="cp-eyebrow text-white/80">{impact.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            {impact.heading}
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-white/90">{impact.lead}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {impact.cards.map((card) => (
              <li key={card.title} className="rounded-2xl bg-white/25 px-4 py-3 backdrop-blur-sm">
                <p className="text-sm font-semibold text-cp-navy">{card.title}</p>
                <p className="mt-1 text-xs leading-5 text-cp-navy/75">{card.description}</p>
              </li>
            ))}
          </ul>
          <Link
            href={impact.href as Route}
            className="mt-6 inline-flex text-sm font-semibold text-cp-navy hover:underline"
          >
            {impact.cta} →
          </Link>
        </SectionReveal>
      </div>
    </section>
  )
}
