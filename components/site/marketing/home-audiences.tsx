"use client"

import Image from "next/image"
import { ArrowRight, Check } from "lucide-react"

import { Eyebrow } from "@/components/site/eyebrow"
import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { Section } from "@/components/site/section"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"

export function HomeAudiences() {
  return (
    <Section
      tone="transparent"
      className="overflow-hidden bg-white"
      innerClassName="flex max-w-[1280px] flex-col gap-20 px-4 py-16 md:px-8 lg:gap-32 lg:py-32"
    >
      {homePage.audiences.map((audience, index) => {
        const reverse = Boolean(audience.reverse)

        return (
          <div
            key={audience.number}
            className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20"
          >
            <SectionReveal kind={reverse ? "right" : "left"} className={cn(reverse && "lg:order-2")}>
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
                  <Image
                    src={audience.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 568px"
                    priority={index === 0}
                  />
                </div>
                <div
                  className={cn(
                    "absolute -bottom-6 z-10 rounded-2xl bg-[#0B2646] p-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]",
                    reverse ? "-left-3 lg:-left-6" : "-right-3 lg:-right-6",
                  )}
                >
                  <p className="font-display text-3xl/9 font-extrabold text-white">{audience.number}</p>
                  <p className="pt-1 text-[11px]/[16.5px] font-bold tracking-[0.16em] text-white/60 uppercase">
                    {audience.label}
                  </p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal
              kind={reverse ? "left" : "right"}
              delay={0.06}
              className={cn(reverse && "lg:order-1")}
            >
              <Eyebrow>{audience.eyebrow}</Eyebrow>
              <h3 className="pt-4 font-display text-4xl/[1.04] font-extrabold tracking-[-0.03em] text-[#0B2646] md:text-5xl/[49.92px]">
                {audience.title}
              </h3>
              <ul className="space-y-4 pt-8">
                {audience.points.map((point) => (
                  <li key={point} className="flex items-start gap-3.5 text-base/[26px] text-[#314158]">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                      <Check className="size-3.5" strokeWidth={1.75} aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-9">
                <PillLink href={audience.primary.href} variant="primary" size="pill-lg">
                  {audience.primary.label}
                  <ArrowRight className="size-4" aria-hidden />
                </PillLink>
                {"secondary" in audience && audience.secondary ? (
                  <PillLink
                    href={audience.secondary.href}
                    variant="ghost"
                    size="pill-lg"
                    className="border-mist bg-white"
                  >
                    {audience.secondary.label}
                  </PillLink>
                ) : null}
              </div>
            </SectionReveal>
          </div>
        )
      })}
    </Section>
  )
}
