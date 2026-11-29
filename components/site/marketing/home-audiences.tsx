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
    <section className="bg-white">
      <div className="cp-section flex flex-col gap-20 md:gap-24">
        {homePage.audiences.map((audience, index) => (
          <div
            key={audience.tag}
            className={cn(
              "grid gap-8 md:grid-cols-2 md:items-center md:gap-12",
              audience.reverse && "md:[&>*:first-child]:order-2",
            )}
          >
            <SectionReveal kind={index % 2 === 0 ? "left" : "right"}>
              <div className="relative overflow-hidden rounded-[1.75rem]">
                <Image
                  src={audience.image}
                  alt=""
                  width={780}
                  height={560}
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute bottom-4 right-4 rounded-lg bg-cp-navy px-3 py-1.5 text-[0.7rem] font-semibold tracking-wide text-white uppercase">
                  {audience.tag}
                </span>
              </div>
            </SectionReveal>

            <SectionReveal kind={index % 2 === 0 ? "right" : "left"} delay={0.06}>
              <div>
                <SectionHeading eyebrow={audience.eyebrow} title={audience.title} />
                <ul className="mt-6 space-y-3">
                  {audience.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-cp-navy/80 md:text-base">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cp-primary/10 text-cp-primary">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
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
        ))}
      </div>
    </section>
  )
}
