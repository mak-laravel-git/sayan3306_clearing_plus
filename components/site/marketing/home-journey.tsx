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

import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"

const icons = [ClipboardPen, Shield, CheckCircle2, MessageSquare, Timer, Trophy]

export function HomeJourney() {
  const { journey } = homePage
  const [active, setActive] = useState(0)
  const step = journey.steps[active] ?? journey.steps[0]

  return (
    <section className="bg-cp-navy text-white">
      <div className="cp-section">
        <SectionReveal>
          <p className="cp-eyebrow text-white/55">{journey.eyebrow}</p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            {journey.heading}
          </h2>
          <p className="mt-2 text-2xl font-medium text-white/55 md:text-3xl">{journey.subheading}</p>
        </SectionReveal>

        <SectionReveal delay={0.06} className="mt-10">
          <ol className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {journey.steps.map((item, index) => {
              const Icon = icons[index] ?? ClipboardPen
              const isActive = index === active
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    className={cn(
                      "flex w-full flex-col items-center gap-2 rounded-2xl border px-2 py-3 text-center transition-colors",
                      isActive
                        ? "border-white/30 bg-white text-cp-navy shadow-[0_0_28px_rgba(255,255,255,0.2)]"
                        : "border-white/10 bg-white/5 text-white/65 hover:bg-white/10",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-10 items-center justify-center rounded-xl",
                        isActive ? "bg-cp-paper" : "bg-white/5",
                      )}
                    >
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="text-[0.7rem] font-semibold leading-tight">{item.label}</span>
                    <span className={cn("text-[0.65rem]", isActive ? "text-cp-steel" : "text-white/40")}>
                      {item.detail}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </SectionReveal>

        <SectionReveal delay={0.1} className="mt-8">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm md:p-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-white/50 uppercase">
              {journey.card.eyebrow}
            </p>
            <h3 className="font-display mt-3 text-2xl font-semibold">{step.label}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
              {journey.card.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActive((value) => Math.max(0, value - 1))}
                disabled={active === 0}
                className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setActive((value) => Math.min(journey.steps.length - 1, value + 1))}
                disabled={active >= journey.steps.length - 1}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-cp-navy shadow-[0_0_28px_rgba(255,255,255,0.35)] disabled:opacity-40"
              >
                Next step →
              </button>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
