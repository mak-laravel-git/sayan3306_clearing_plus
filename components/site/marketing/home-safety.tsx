"use client"

import Image from "next/image"
import {
  Building2,
  Fingerprint,
  LifeBuoy,
  ShieldCheck,
  Users,
  Video,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"

import { StaggerContainer, StaggerItem } from "@/components/animations"
import { Eyebrow } from "@/components/site/eyebrow"
import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { Container } from "@/components/site/section"
import { Card } from "@/components/ui/card"
import { homePage } from "@/content/pages/home"

const icons: Record<string, LucideIcon> = {
  fingerprint: Fingerprint,
  building2: Building2,
  users: Users,
  video: Video,
  shieldCheck: ShieldCheck,
  lifeBuoy: LifeBuoy,
}

export function HomeSafety() {
  const { safety } = homePage

  return (
    <section className="relative isolate overflow-hidden bg-[#0b1d33] text-white">
      <Image
        src="/marketing/safety-stadium.jpg"
        alt=""
        fill
        className="-z-20 object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-[#0b1d33]/80" aria-hidden />

      <Container
        size="sm"
        className="grid max-w-[1280px] gap-12 py-16 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-[120px]"
      >
      <SectionReveal className="lg:col-span-5">
        <Eyebrow tone="light" className="text-white/60">
          {safety.eyebrow}
        </Eyebrow>
        <h2 className="pt-4 font-display text-4xl/[1.03] font-extrabold tracking-[-0.035em] text-white md:text-5xl">
          {safety.heading}
        </h2>
        <p className="pt-5 text-base/6 text-white/60">{safety.lead}</p>
        <PillLink href={safety.cta.href} variant="glass" size="pill" className="mt-8 h-11 border-white/20">
          {safety.cta.label}
          <ArrowRight className="size-4" aria-hidden />
        </PillLink>
      </SectionReveal>

      <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
        {safety.items.map((item) => {
          const Icon = icons[item.icon] ?? ShieldCheck
          return (
            <StaggerItem key={item.title}>
              <Card className="h-full gap-0 rounded-3xl border border-white/10 bg-white/[0.05] p-7 text-white shadow-none ring-0 backdrop-blur-lg">
                <Icon className="size-5 text-white/70" aria-hidden />
                <h3 className="pt-5 font-display text-base/6 font-bold text-white">{item.title}</h3>
                <p className="pt-2 text-[13px]/5 text-white/50">{item.description}</p>
              </Card>
            </StaggerItem>
          )
        })}
      </StaggerContainer>
      </Container>
    </section>
  )
}
