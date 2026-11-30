"use client"

import { Check, Lock, Send } from "lucide-react"

import { FeatureCardGrid } from "@/components/site/marketing/feature-card-grid"
import { SectionHeading } from "@/components/site/marketing/section-heading"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"
import { Container } from "@/components/site/section"

export function HomePpm() {
  const { humanMiddle } = homePage

  return (
    <section className="bg-[#F5F7FA]">
      <Container className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
        <div className="text-left">
          <SectionHeading
            className="max-w-xl text-left"
            eyebrow={humanMiddle.eyebrow}
            title={humanMiddle.heading}
            lead={humanMiddle.lead}
          />
          <FeatureCardGrid className="mt-8" columns={2} items={humanMiddle.points} />
        </div>

        <SectionReveal kind="right">
          <div className="relative lg:pt-2">
            {/* Soft purple glow — top-left of the chat card only (no hard rings) */}
            <div
              className="pointer-events-none absolute -top-10 -left-12 h-56 w-56 rounded-full bg-[#8B82F0]/55 blur-[70px]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute top-4 -left-4 h-36 w-40 rounded-full bg-[#C4BFFF]/40 blur-[50px]"
              aria-hidden
            />

            <div className="relative overflow-hidden rounded-[1.75rem] border border-secondary/8 bg-white shadow-[0_24px_60px_rgba(50,34,194,0.12)]">
              <div className="flex items-center justify-between gap-3 border-b border-secondary/8 px-4 py-4 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#9B93F5] to-[#3222C2] text-sm font-bold text-white">
                    SO
                    <span
                      className="absolute right-0.5 bottom-0.5 size-2.5 rounded-full border-2 border-white bg-primary"
                      aria-hidden
                    />
                  </span>
                  <div className="min-w-0 text-left">
                    <p className="truncate text-sm font-semibold text-foreground">{humanMiddle.chat.name}</p>
                    <p className="mt-0.5 text-xs font-medium text-primary">{humanMiddle.chat.role}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#EEF1F6] px-2.5 py-1 text-[0.65rem] font-semibold text-secondary/65">
                  <Lock className="size-3" aria-hidden />
                  PPM-managed
                </span>
              </div>

              <div className="space-y-3 bg-[#F8F9FC] px-4 py-4 sm:px-5">
                <p className="mx-auto w-fit rounded-full bg-white px-3 py-1 text-center text-[0.7rem] font-medium text-muted-foreground shadow-sm">
                  {humanMiddle.chat.claim}
                </p>

                {humanMiddle.chat.messages.map((message) => (
                  <div
                    key={message.text}
                    className={cn(
                      "max-w-[92%] rounded-2xl px-3.5 py-2.5 text-left text-sm leading-6",
                      message.from === "ppm"
                        ? "border border-secondary/8 bg-white text-secondary shadow-sm"
                        : "ml-auto bg-secondary text-white",
                    )}
                  >
                    {message.text}
                  </div>
                ))}

                <div className="flex items-center justify-center gap-2 rounded-xl bg-[#E8E6FF] px-3 py-2.5 text-xs font-medium text-primary">
                  <Check className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
                  {humanMiddle.chat.status}
                </div>
              </div>

              <div className="border-t border-secondary/8 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2 rounded-full border border-secondary/10 bg-[#F5F7FA] px-3 py-2">
                  <span className="flex-1 text-left text-sm text-muted-foreground">Write a message...</span>
                  <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-white">
                    <Send className="size-3.5" aria-hidden />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  )
}
