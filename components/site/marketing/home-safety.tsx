"use client"

import Image from "next/image"

import { FeatureCardGrid } from "@/components/site/marketing/feature-card-grid"
import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionHeading } from "@/components/site/marketing/section-heading"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"

export function HomeSafety() {
  const { safety } = homePage

  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image
        src="/marketing/safety-stadium.jpg"
        alt=""
        fill
        className="object-cover object-center opacity-50"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#081526]/88" aria-hidden />
      <div className="cp-section relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading light eyebrow={safety.eyebrow} title={safety.heading} lead={safety.lead} />
          <SectionReveal delay={0.08}>
            <PillLink href={safety.cta.href} variant="outline" className="mt-7">
              {safety.cta.label} →
            </PillLink>
          </SectionReveal>
        </div>
        <FeatureCardGrid tone="dark" columns={2} items={safety.items} />
      </div>
    </section>
  )
}
