"use client"

import {
  ClipboardList,
  Fingerprint,
  Search,
  UserRoundPlus,
  type LucideIcon,
} from "lucide-react"

import { Eyebrow } from "@/components/site/eyebrow"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { homePage } from "@/content/pages/home"
import type { Route } from "next"
import { StaggerContainer, StaggerItem } from "@/components/animations"
import { Container } from "@/components/site/section"

const icons = {
  userRound: UserRoundPlus,
  fingerprint: Fingerprint,
  search: Search,
  clipboardList: ClipboardList,
  badgeCheck: Fingerprint,
} as const satisfies Record<string, LucideIcon>

export function HomeSteps() {
  return (
    <section className="bg-[#F5F7FA]">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <SectionReveal>
            <Eyebrow>{homePage.stepsEyebrow}</Eyebrow>
            <h2 className="font-display mt-3 max-w-xl text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {homePage.stepsHeading}
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.05} className="lg:pb-1">
            <p className="text-sm leading-7 text-secondary/65 md:text-base">{homePage.stepsIntro}</p>
            <Link
              href={homePage.stepsCta.href as Route}
              className="mt-4 inline-flex text-sm font-semibold text-foreground hover:underline"
            >
              {homePage.stepsCta.label} →
            </Link>
          </SectionReveal>
        </div>

        <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homePage.steps.map((step) => {
            const Icon = icons[step.icon] ?? Search
            return (
              <StaggerItem key={step.step}>
                <article className="flex h-full flex-col rounded-[1.5rem] border border-secondary/8 bg-white p-5 shadow-[0_8px_24px_rgba(8,21,38,0.04)]">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-display text-[1.75rem] leading-none font-bold text-primary">
                      {step.step}
                    </p>
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#EEF1F6] text-secondary/70">
                      <Icon className="size-4" strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-secondary/65">{step.description}</p>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </Container>
    </section>
  )
}
