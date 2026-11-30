"use client"

import { useState } from "react"
import {
  CheckCircle2,
  ClipboardPen,
  MessageSquare,
  Shield,
  Timer,
  Trophy,
} from "lucide-react"

import { Eyebrow } from "@/components/site/eyebrow"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"
import { Container } from "@/components/site/section"

const icons = [ClipboardPen, Shield, CheckCircle2, MessageSquare, Timer, Trophy]

export function HomeJourney() {
  const { journey } = homePage
  const [active, setActive] = useState(0)
  const step = journey.steps[active] ?? journey.steps[0]

  return (
    <section className="relative isolate overflow-hidden bg-[#0B2646] text-white">
      {/* Soft purple/indigo glow only — no hard circle strokes */}
      <div
        className="pointer-events-none absolute -top-1/4 -right-1/4 size-[70%] max-w-[42rem] rounded-full bg-[#3222C2]/45 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-[10%] right-[-8%] size-[50%] max-w-[28rem] rounded-full bg-[#5B4BD7]/30 blur-[90px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 88% 42%, rgba(50,34,194,0.28) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <Container className="relative z-10">
        <SectionReveal className="max-w-3xl text-left">
          <Eyebrow className="text-white/75">{journey.eyebrow}</Eyebrow>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            {journey.heading}
          </h2>
          <p className="mt-2 text-2xl font-medium text-white/45 md:text-3xl">{journey.subheading}</p>
        </SectionReveal>

        <SectionReveal delay={0.06} className="mt-12">
          <div className="relative">
            <div
              className="pointer-events-none absolute top-7 right-[8%] left-[8%] hidden h-px bg-white/20 lg:block"
              aria-hidden
            />
            <ol className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {journey.steps.map((item, index) => {
                const Icon = icons[index] ?? ClipboardPen
                const isActive = index === active
                return (
                  <li key={item.label} className="relative flex justify-center">
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      className="group flex w-full max-w-[9.5rem] flex-col items-center gap-3 bg-transparent text-center"
                    >
                      <span
                        className={cn(
                          "relative z-10 flex size-14 items-center justify-center rounded-2xl transition-colors",
                          isActive
                            ? "border border-white bg-white text-[#0B2646] shadow-[0_0_32px_rgba(255,255,255,0.28)]"
                            : "border border-white/15 bg-[#0C1D33] text-white/80 group-hover:border-white/30 group-hover:bg-[#10253F] group-hover:text-white",
                        )}
                      >
                        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="space-y-1">
                        <span
                          className={cn(
                            "block text-[0.7rem] font-semibold leading-tight",
                            isActive ? "text-white" : "text-white/50",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="block text-[0.65rem] tracking-[0.12em] text-white/35 uppercase">
                          {item.detail}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1} className="mt-10">
          <div className="flex flex-col gap-6 rounded-3xl border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm md:flex-row md:items-end md:justify-between md:p-8">
            <div className="max-w-2xl text-left">
              <p className="text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">
                {step.eyebrow}
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold">{step.label}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65 md:text-base">{step.body}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActive((value) => Math.max(0, value - 1))}
                disabled={active === 0}
                className="min-h-11 rounded-full border border-white/40 bg-transparent px-5 text-sm font-semibold text-white disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setActive((value) => Math.min(journey.steps.length - 1, value + 1))}
                disabled={active >= journey.steps.length - 1}
                className="min-h-11 rounded-full bg-white px-5 text-sm font-semibold text-[#0B2646] shadow-[0_0_32px_rgba(255,255,255,0.45)] disabled:opacity-40"
              >
                Next step →
              </button>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  )
}
