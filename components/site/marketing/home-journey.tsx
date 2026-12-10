"use client"

import { useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  ClipboardPen,
  MessagesSquare,
  Shield,
  Timer,
  Trophy,
} from "lucide-react"

import { Eyebrow } from "@/components/site/eyebrow"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { Section } from "@/components/site/section"
import { Button } from "@/components/ui/button"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"

const icons = [ClipboardPen, Shield, CheckCircle2, MessagesSquare, Timer, Trophy]

export function HomeJourney() {
  const { journey } = homePage
  const [active, setActive] = useState(0)
  const step = journey.steps[active] ?? journey.steps[0]

  return (
    <Section
      tone="transparent"
      className="relative isolate overflow-hidden bg-[#0B2646] text-white"
      innerClassName="relative z-10 max-w-[1280px] px-4 py-16 md:px-8 lg:py-32"
    >
      <div
        className="pointer-events-none absolute top-10 left-[calc(50%+600px)] -z-10 hidden size-[520px] rounded-full bg-[#3222C2]/[0.32] blur-[103px] lg:block"
        aria-hidden
      />

      <SectionReveal className="max-w-3xl">
        <Eyebrow tone="light" className="text-white">
          {journey.eyebrow}
        </Eyebrow>
        <h2 className="mt-4 font-display text-4xl/[1.03] font-extrabold tracking-[-0.035em] text-white md:text-5xl">
          {journey.heading}
          <br />
          <span className="text-mist">{journey.subheading}</span>
        </h2>
      </SectionReveal>

      <SectionReveal delay={0.06} className="mt-14">
        <div className="relative">
          <div
            className="pointer-events-none absolute top-7 right-[8.3%] left-[8.3%] hidden h-px bg-white/15 lg:block"
            aria-hidden
          />
          <ol className="grid grid-cols-3 gap-3 lg:grid-cols-6">
            {journey.steps.map((item, index) => {
              const Icon = icons[index] ?? ClipboardPen
              const isActive = index === active
              return (
                <li key={item.label} className="relative">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-current={isActive ? "step" : undefined}
                    className="group flex w-full flex-col items-center bg-transparent text-center"
                  >
                    <span
                      className={cn(
                        "relative z-10 flex size-14 items-center justify-center rounded-2xl border transition-colors",
                        isActive
                          ? "border-white bg-white text-[#081526]"
                          : "border-white/15 bg-[#0C1D33] text-white/60 group-hover:text-white",
                      )}
                    >
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <span
                      className={cn(
                        "mt-4 text-sm/5 font-semibold",
                        isActive ? "text-white" : "text-white/55",
                      )}
                    >
                      {item.label}
                    </span>
                    <span className="pt-1 text-[11px]/[16.5px] tracking-[0.05em] text-white/35 uppercase">
                      {item.detail.replace("STEP", "Step")}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </SectionReveal>

      <SectionReveal delay={0.1} className="mt-10">
        <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-lg md:p-9 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs/4 font-bold tracking-[0.18em] text-white uppercase">{step.eyebrow}</p>
            <h3 className="pt-2 font-display text-3xl/9 font-extrabold tracking-[-0.025em] text-white">
              {step.label}
            </h3>
            <p className="pt-3 text-lg/[29.25px] text-white/65">{step.body}</p>
          </div>
          <div className="flex gap-2 lg:col-span-4 lg:justify-end">
            <Button
              type="button"
              variant="pill-glass"
              size="pill"
              className="h-10 min-h-10 px-4 text-sm/5"
              onClick={() => setActive((value) => Math.max(0, value - 1))}
              disabled={active === 0}
            >
              Previous
            </Button>
            <Button
              type="button"
              variant="pill-light"
              size="pill"
              glow
              className="h-10 min-h-10 px-4 text-sm/5"
              onClick={() => setActive((value) => Math.min(journey.steps.length - 1, value + 1))}
              disabled={active >= journey.steps.length - 1}
            >
              Next step
              <ArrowRight aria-hidden />
            </Button>
          </div>
        </div>
      </SectionReveal>
    </Section>
  )
}
