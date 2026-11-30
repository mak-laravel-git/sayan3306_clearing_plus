"use client"

import Image from "next/image"

import { FeatureCardGrid } from "@/components/site/marketing/feature-card-grid"
import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionHeading } from "@/components/site/marketing/section-heading"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { Container } from "@/components/site/section"

export function HomeSafety() {
  const { safety } = homePage

  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image
        src="/marketing/safety-stadium.jpg"
        alt=""
        fill
        className="object-cover object-center scale-105 blur-[1px]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#06101c]/82" aria-hidden />
      <Container className="relative z-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
        <div>
          <SectionHeading light eyebrow={safety.eyebrow} title={safety.heading} lead={safety.lead} />
          <SectionReveal delay={0.08}>
            <PillLink href={safety.cta.href} variant="outline" className="mt-7 border-white/55">
              {safety.cta.label} →
            </PillLink>
          </SectionReveal>
        </div>
        <FeatureCardGrid tone="dark" columns={2} items={safety.items} className="gap-3" />
      </Container>
    </section>
  )
}
