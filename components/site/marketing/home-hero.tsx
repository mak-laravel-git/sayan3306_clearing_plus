"use client"

import Image from "next/image"
import { ArrowRight, Lock, Play, Search, ShieldCheck, Users } from "lucide-react"

import { FadeIn, ScaleIn, SlideUp } from "@/components/animations"
import { HeroHighlightVideo } from "@/components/site/marketing/hero-highlight-video"
import { Badge } from "@/components/ui/badge"
import { PillLink } from "@/components/site/marketing/pill-link"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { homePage } from "@/content/pages/home"
import type { Route } from "next"
import { Container } from "@/components/site/section"

const trustIcons = {
  shieldCheck: ShieldCheck,
  search: Search,
  users: Users,
  lock: Lock,
} as const

export function HomeHero() {
  const profile = homePage.sampleProfile
  const accent = "in Football"
  const [headingStart, headingEnd] = homePage.heading.split(accent)
  const headingAccent = accent

  return (
    <section className="relative isolate min-h-[919px] overflow-hidden bg-secondary text-white">
      <Image
        src="/marketing/hero-stadium-full.jpg"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#081526]/95 via-[#081526]/78 to-[#081526]/45"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#081526] via-transparent to-[#081526]/40"
        aria-hidden
      />

      <Container className="relative z-10 grid gap-10 py-24 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8 lg:py-40">
        <SlideUp className="lg:col-span-7">
          <Badge variant="glass" className="h-[30px] gap-2 px-3.5 text-xs font-medium tracking-[0.3px] text-white/80">
            <span className="size-1.5 rounded-full bg-mist" aria-hidden />
            {homePage.eyebrow}
          </Badge>
          <h1 className="font-display mt-7 text-5xl leading-[0.96] font-extrabold tracking-[-0.045em] text-white sm:text-7xl lg:text-[88px]">
            {headingStart}
            <span className="text-mist">{headingAccent}</span>
            {headingEnd}
          </h1>
          <FadeIn delay={0.08}>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/70 lg:text-xl lg:leading-[32.5px]">
              {homePage.lead}
            </p>
          </FadeIn>
          <FadeIn delay={0.14}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <PillLink
                href={homePage.heroCtas[0].href}
                variant="light"
                size="pill-xl"
              >
                {homePage.heroCtas[0].label}
                <ArrowRight className="size-4" aria-hidden />
              </PillLink>
              <PillLink href={homePage.heroCtas[1].href} variant="glass" size="pill-xl">
                {homePage.heroCtas[1].label}
              </PillLink>
              <Link
                href={homePage.heroCtas[2].href as Route}
                className="inline-flex h-12 items-center gap-3 rounded-full pl-1 text-[15px] font-semibold text-white/80 transition-colors hover:text-white"
              >
                <span className="flex size-12 items-center justify-center rounded-full border border-white/25">
                  <Play className="size-3.5 fill-current" aria-hidden />
                </span>
                {homePage.heroCtas[2].label}
              </Link>
            </div>
          </FadeIn>
        </SlideUp>

        <ScaleIn delay={0.1} className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="absolute -left-2 top-16 z-20 max-w-[14rem] rounded-2xl border border-white/15 bg-[#0b2646]/85 px-3 py-2 text-[0.7rem] leading-snug text-white/90 shadow-xl backdrop-blur-md sm:-left-6">
            {profile.claim}
          </div>
          <div className="absolute -right-1 top-28 z-20 rounded-full bg-primary px-3 py-1.5 text-[0.7rem] font-semibold text-white shadow-[0_8px_28px_rgba(50,34,194,0.55)] sm:-right-4">
            {profile.ppm}
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/20 bg-white/10 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium tracking-wide text-white/70">{profile.badge}</p>
              <span className="rounded-full bg-primary/90 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-white">
                {profile.verified}
              </span>
            </div>

            <div className="relative mt-3 overflow-hidden rounded-2xl">
              <Image
                src="/marketing/hero-player.jpg"
                alt=""
                width={500}
                height={640}
                priority
                className="aspect-[5/4] w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081526]/70 via-transparent to-transparent" />
            </div>

            <div className="mt-4">
              <p className="font-display text-xl font-semibold tracking-tight">{profile.name}</p>
              <p className="mt-1 text-sm text-white/75">
                {profile.position} · {profile.age}
              </p>
              <p className="mt-0.5 text-sm text-white/55">{profile.club}</p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["Height", profile.height],
                ["Foot", profile.foot],
                ["Level", profile.level],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 text-center"
                >
                  <p className="text-[0.65rem] uppercase tracking-wide text-white/45">{label}</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>

            <HeroHighlightVideo
              title={profile.highlights}
              subtitle={profile.highlightsSubtitle}
              posterSrc={profile.highlightPoster}
              videoSrc={profile.highlightVideo}
              videoType={profile.highlightVideoType}
            />
          </div>
        </ScaleIn>
      </Container>

      <div className="relative z-10 border-t border-white/10 bg-secondary/55 backdrop-blur-xl lg:absolute lg:inset-x-0 lg:bottom-0">
        <Container as="ul" className="grid gap-4 py-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:py-6">
          {homePage.trustBar.map((item) => {
            const Icon = trustIcons[item.icon]
            return (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#8CA2BC]">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs text-white/55">{item.description}</p>
                </div>
              </li>
            )
          })}
        </Container>
      </div>
    </section>
  )
}
