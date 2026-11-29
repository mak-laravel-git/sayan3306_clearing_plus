"use client"

import {
  BadgeCheck,
  ClipboardList,
  Search,
  UserRound,
  type LucideIcon,
} from "lucide-react"

import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { homePage } from "@/content/pages/home"
import type { Route } from "next"
import { StaggerContainer, StaggerItem } from "@/components/animations"

const icons = {
  userRound: UserRound,
  badgeCheck: BadgeCheck,
  search: Search,
  clipboardList: ClipboardList,
} as const satisfies Record<string, LucideIcon>

export function HomeSteps() {
  return (
    <section className="bg-[#F5F7FA]">
      <div className="cp-section">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <SectionReveal>
            <p className="cp-eyebrow">{homePage.stepsEyebrow}</p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-cp-ink md:text-4xl">
              {homePage.stepsHeading}
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.05}>
            <p className="text-sm leading-7 text-cp-navy/70 md:text-base">{homePage.stepsIntro}</p>
            <Link
              href={homePage.stepsCta.href as Route}
              className="mt-3 inline-flex text-sm font-semibold text-cp-primary hover:underline"
            >
              {homePage.stepsCta.label} →
            </Link>
          </SectionReveal>
        </div>

        <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homePage.steps.map((step) => {
            const Icon = icons[step.icon]
            return (
              <StaggerItem key={step.step}>
                <article className="flex h-full flex-col rounded-3xl border border-cp-navy/8 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-2xl font-bold text-cp-primary">{step.step}</p>
                    <span className="flex size-10 items-center justify-center rounded-full bg-cp-primary/10 text-cp-primary">
                      <Icon className="size-4" aria-hidden />
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-lg font-semibold text-cp-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-cp-navy/70">{step.description}</p>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
