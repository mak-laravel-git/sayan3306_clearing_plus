"use client"

import {
  ArrowRight,
  ClipboardList,
  Fingerprint,
  Search,
  UserRoundPlus,
  type LucideIcon,
} from "lucide-react"
import type { Route } from "next"

import { StaggerContainer, StaggerItem } from "@/components/animations"
import { Eyebrow } from "@/components/site/eyebrow"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { Section } from "@/components/site/section"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Card } from "@/components/ui/card"
import { homePage } from "@/content/pages/home"

const icons = {
  userRound: UserRoundPlus,
  fingerprint: Fingerprint,
  search: Search,
  clipboardList: ClipboardList,
  badgeCheck: Fingerprint,
} as const satisfies Record<string, LucideIcon>

export function HomeSteps() {
  return (
    <Section tone="transparent" className="bg-[#F5F7FA]" innerClassName="max-w-[1280px] px-4 py-16 md:px-8 lg:py-[120px]">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <SectionReveal className="lg:col-span-7">
          <Eyebrow>{homePage.stepsEyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl/[1.03] font-extrabold tracking-[-0.035em] text-[#0b1d33] md:text-5xl">
            Four steps from release <br className="hidden md:block" />
            to your next club.
          </h2>
        </SectionReveal>
        <SectionReveal delay={0.05} className="lg:col-span-5">
          <p className="text-lg/[29.25px] text-[#45556C]">{homePage.stepsIntro}</p>
          <Link
            href={homePage.stepsCta.href as Route}
            className="mt-5 inline-flex items-center gap-2 text-base/6 font-semibold text-[#0b1d33] hover:underline"
          >
            {homePage.stepsCta.label}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </SectionReveal>
      </div>

      <StaggerContainer className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {homePage.steps.map((step) => {
          const Icon = icons[step.icon] ?? Search
          return (
            <StaggerItem key={step.step}>
              <Card className="h-full gap-0 rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-none ring-0">
                <div className="flex items-center justify-between">
                  <p className="font-display text-5xl/[48px] font-extrabold tracking-[-0.025em] text-primary">
                    {step.step}
                  </p>
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[#F5F7FA] text-[#0b1d33]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                </div>
                <h3 className="pt-10 font-display text-xl/7 font-bold text-[#0b1d33]">{step.title}</h3>
                <p className="pt-3 text-[15px]/[24.375px] text-[#457B9C]">{step.description}</p>
              </Card>
            </StaggerItem>
          )
        })}
      </StaggerContainer>
    </Section>
  )
}
