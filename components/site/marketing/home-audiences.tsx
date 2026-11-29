"use client"

import Image from "next/image"
import { Check } from "lucide-react"

import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionHeading } from "@/components/site/marketing/section-heading"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"

export function HomeAudiences() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="cp-section flex flex-col gap-20 md:gap-28">
        {homePage.audiences.map((audience, index) => {
          const reverse = Boolean(audience.reverse)
          return (
            <div
              key={audience.number}
              className={cn(
                "relative grid gap-8 md:grid-cols-2 md:items-center md:gap-14",
                reverse && "md:[&>*:first-child]:order-2",
              )}
            >
              {/* Soft ambient purple glow — blurred, no hard edges */}
              <div
                className={cn(
                  "pointer-events-none absolute bottom-8 h-40 w-56 rounded-full bg-[#3222C2]/20 blur-[70px]",
                  reverse ? "left-4 md:left-[42%]" : "left-1/2 md:left-[52%]",
                )}
                aria-hidden
              />

              <SectionReveal kind={index % 2 === 0 ? "left" : "right"}>
                <div className={cn("relative", reverse ? "md:pl-2" : "md:pr-2")}>
                  <div className="overflow-hidden rounded-[1.75rem]">
                    <Image
                      src={audience.image}
                      alt=""
                      width={780}
                      height={560}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <span
                    className={cn(
                      "absolute z-10 flex min-w-[5.75rem] flex-col rounded-xl bg-cp-navy px-3.5 py-2.5 shadow-[0_12px_28px_rgba(8,21,38,0.35)]",
                      reverse
                        ? "-bottom-2 left-3 sm:bottom-3 sm:left-0"
                        : "right-3 -bottom-2 sm:right-0 sm:bottom-3",
                    )}
                  >
                    <span className="font-display text-2xl leading-none font-semibold text-white md:text-[1.75rem]">
                      {audience.number}
                    </span>
                    <span className="mt-1 max-w-[7.5rem] text-[0.6rem] leading-tight font-semibold tracking-[0.12em] text-[#A89CFF] uppercase">
                      {audience.label}
                    </span>
                  </span>
                </div>
              </SectionReveal>

              <SectionReveal kind={index % 2 === 0 ? "right" : "left"} delay={0.06}>
                <div className="relative">
                  <SectionHeading eyebrow={audience.eyebrow} title={audience.title} />
                  <ul className="mt-6 space-y-3.5">
                    {audience.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-6 text-cp-navy/80 md:text-base"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cp-primary text-white">
                          <Check className="size-3" strokeWidth={3} aria-hidden />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="relative mt-7 flex flex-wrap gap-3">
                    <PillLink href={audience.primary.href} variant="primary">
                      {audience.primary.label} →
                    </PillLink>
                    {"secondary" in audience && audience.secondary ? (
                      <PillLink href={audience.secondary.href} variant="ghost">
                        {audience.secondary.label}
                      </PillLink>
                    ) : null}
                  </div>
                </div>
              </SectionReveal>
            </div>
          )
        })}
      </div>
    </section>
  )
}
