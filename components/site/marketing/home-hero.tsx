"use client"

import Image from "next/image"
import { ArrowRight, Lock, Play, Search, ShieldCheck, Users } from "lucide-react"

import { FadeIn, ScaleIn, SlideUp } from "@/components/animations"
import { HeroHighlightVideo } from "@/components/site/marketing/hero-highlight-video"
import { PillLink } from "@/components/site/marketing/pill-link"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { homePage } from "@/content/pages/home"
import type { Route } from "next"

const trustIcons = {
  shieldCheck: ShieldCheck,
  search: Search,
  users: Users,
  lock: Lock,
} as const

export function HomeHero() {
  const profile = homePage.sampleProfile

  return (
    <section className="relative isolate overflow-hidden bg-[#081526] text-white">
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

      <div className="cp-section relative z-10 grid gap-10 pb-8 pt-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:pb-10 md:pt-16 lg:gap-12">
        <SlideUp className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-cp-primary" aria-hidden />
            {homePage.eyebrow}
          </p>
          <h1 className="font-display mt-5 text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {homePage.headingParts.before}
            <span className="text-white">{homePage.headingParts.emphasize}</span>
            {homePage.headingParts.middle}
            <span className="text-white">{homePage.headingParts.emphasize2}</span>
            {homePage.headingParts.after}
          </h1>
          <FadeIn delay={0.08}>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75 md:text-lg md:leading-8">
              {homePage.lead}
            </p>
          </FadeIn>
          <FadeIn delay={0.14}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PillLink
                href={homePage.heroCtas[0].href}
                variant="light"
                className="min-h-11 shadow-[0_0_32px_rgba(255,255,255,0.35)]"
              >
                {homePage.heroCtas[0].label}
                <ArrowRight className="size-4" aria-hidden />
              </PillLink>
              <PillLink href={homePage.heroCtas[1].href} variant="outline" className="min-h-11">
                {homePage.heroCtas[1].label}
              </PillLink>
              <Link
                href={homePage.heroCtas[2].href as Route}
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm font-semibold text-white/90 transition-colors hover:text-white"
              >
                <span className="flex size-9 items-center justify-center rounded-full border border-white/40 bg-white/10">
                  <Play className="size-3.5 fill-current" aria-hidden />
                </span>
                {homePage.heroCtas[2].label}
              </Link>
            </div>
          </FadeIn>
        </SlideUp>

        <ScaleIn delay={0.1} className="relative mx-auto w-full max-w-md lg:max-w-lg">
          <div className="absolute -left-2 top-16 z-20 max-w-[14rem] rounded-2xl border border-white/15 bg-[#0b2646]/85 px-3 py-2 text-[0.7rem] leading-snug text-white/90 shadow-xl backdrop-blur-md sm:-left-6">
            {profile.claim}
          </div>
          <div className="absolute -right-1 top-28 z-20 rounded-full bg-cp-primary px-3 py-1.5 text-[0.7rem] font-semibold text-white shadow-[0_8px_28px_rgba(50,34,194,0.55)] sm:-right-4">
            {profile.ppm}
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/20 bg-white/10 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium tracking-wide text-white/70">{profile.badge}</p>
              <span className="rounded-full bg-cp-primary/90 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-white">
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
      </div>

      <div className="relative z-10 border-t border-white/10 bg-[#081526]/55 backdrop-blur-xl">
        <ul className="cp-section grid gap-4 py-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:py-6">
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
        </ul>
      </div>
    </section>
  )
}
