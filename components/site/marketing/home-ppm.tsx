"use client"

import { Lock, Send } from "lucide-react"

import { FeatureCardGrid } from "@/components/site/marketing/feature-card-grid"
import { SectionHeading } from "@/components/site/marketing/section-heading"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"

export function HomePpm() {
  const { humanMiddle } = homePage

  return (
    <section className="bg-[#F5F7FA]">
      <div className="cp-section grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow={humanMiddle.eyebrow}
            title={humanMiddle.heading}
            lead={humanMiddle.lead}
          />
          <FeatureCardGrid className="mt-8" columns={2} items={humanMiddle.points} />
        </div>

        <SectionReveal kind="right">
          <div className="rounded-[1.75rem] border border-cp-navy/10 bg-white p-4 shadow-[0_24px_60px_rgba(50,34,194,0.12)] sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-cp-navy/8 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-cp-primary/15 text-sm font-bold text-cp-primary">
                  SO
                </span>
                <div>
                  <p className="text-sm font-semibold text-cp-ink">{humanMiddle.chat.name}</p>
                  <p className="text-xs text-cp-steel">{humanMiddle.chat.role}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-cp-paper px-2.5 py-1 text-[0.65rem] font-semibold text-cp-navy">
                <Lock className="size-3" aria-hidden />
                PPM-managed
              </span>
            </div>

            <p className="mt-4 text-center text-[0.7rem] font-medium text-cp-steel">
              {humanMiddle.chat.claim}
            </p>

            <div className="mt-4 space-y-3">
              {humanMiddle.chat.messages.map((message) => (
                <div
                  key={message.text}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-6",
                    message.from === "ppm"
                      ? "bg-cp-paper text-cp-navy"
                      : "ml-auto bg-cp-navy text-white",
                  )}
                >
                  {message.text}
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl bg-cp-primary/10 px-3 py-2 text-xs font-medium text-cp-primary">
              ✓ {humanMiddle.chat.status}
            </div>

            <div className="mt-4 flex items-center gap-2 rounded-full border border-cp-navy/10 bg-cp-paper px-3 py-2">
              <span className="flex-1 text-sm text-cp-steel">Write a message...</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-cp-navy text-white">
                <Send className="size-3.5" aria-hidden />
              </span>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
