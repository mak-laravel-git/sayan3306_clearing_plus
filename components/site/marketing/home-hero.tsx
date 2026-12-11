"use client"

import Image from "next/image"
import { ArrowRight, MessagesSquare, Play, ShieldCheck } from "lucide-react"
import type { Route } from "next"

import { FadeIn, ScaleIn, SlideUp } from "@/components/animations"
import { HeroHighlightVideo } from "@/components/site/marketing/hero-highlight-video"
import { PillLink } from "@/components/site/marketing/pill-link"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Badge } from "@/components/ui/badge"
import { homePage } from "@/content/pages/home"
import { Lock, Search, Users } from "lucide-react"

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

  return (
    <section className="relative isolate overflow-hidden bg-[#0b1d33] text-white lg:min-h-[919px]">
      <Image
        src="/marketing/hero-stadium-full.jpg"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0b1d33]/95 via-[#0b1d33]/78 to-[#0b1d33]/45"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0b1d33] via-transparent to-[#0b1d33]/40"
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-14 px-4 pt-20 pb-12 md:px-8 lg:grid-cols-12 lg:items-center lg:py-40">
        <SlideUp className="lg:col-span-7">
          <Badge
            variant="glass"
            className="h-auto min-h-[30px] gap-2 whitespace-normal px-3.5 py-1.5 text-left text-xs/4 font-medium tracking-[0.3px] text-white/80"
          >
            <span className="size-1.5 rounded-full bg-mist" aria-hidden />
            {homePage.eyebrow}
          </Badge>
          <h1 className="mt-7 font-display text-[44px]/[0.96] font-extrabold tracking-[-0.045em] text-white sm:text-7xl lg:text-[88px]/[84.48px]">
            {headingStart}
            <span className="text-mist">{accent}</span>
            {headingEnd}
          </h1>
          <FadeIn delay={0.08}>
            <p className="mt-7 max-w-xl text-lg/8 text-white/70 lg:text-xl/[32.5px]">
              {homePage.lead}
            </p>
          </FadeIn>
          <FadeIn delay={0.14}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <PillLink href={homePage.heroCtas[0].href} variant="light" size="pill-xl">
                {homePage.heroCtas[0].label}
                <ArrowRight className="size-4" aria-hidden />
              </PillLink>
              <PillLink href={homePage.heroCtas[1].href} variant="glass" size="pill-xl">
                {homePage.heroCtas[1].label}
              </PillLink>
              <Link
                href={homePage.heroCtas[2].href as Route}
                className="inline-flex h-12 items-center gap-3 rounded-full pl-1 text-[15px]/[22.5px] font-semibold text-white/80 transition-colors hover:text-white"
              >
                <span className="flex size-12 items-center justify-center rounded-full border border-white/25">
                  <Play className="size-4" aria-hidden />
                </span>
                {homePage.heroCtas[2].label}
              </Link>
            </div>
          </FadeIn>
        </SlideUp>

        <ScaleIn delay={0.1} className="relative mx-auto w-full max-w-[474px] lg:col-span-5 lg:max-w-none">
          <div
            className="absolute -inset-8 rounded-[48px] bg-[#B6F24B]/10 blur-[55px]"
            aria-hidden
          />
          <div className="relative rounded-[30px] border border-white/15 bg-white/[0.07] p-3 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop-blur-3xl">
            <div className="relative h-[330px] overflow-hidden rounded-[22px]">
              <Image
                src="/marketing/hero-player.jpg"
                alt=""
                fill
                priority
                className="object-cover object-top"
                sizes="474px"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0b1d33] via-[#0b1d33]/30 to-transparent"
                aria-hidden
              />
              <span className="absolute top-4 left-4 rounded-full bg-[#0b1d33]/70 px-2.5 py-1 text-[11px]/[16.5px] font-semibold text-white/80 backdrop-blur-lg">
                {profile.badge}
              </span>
              <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px]/[16.5px] font-bold text-white">
                <ShieldCheck className="size-3.5" aria-hidden />
                {profile.verified}
              </span>
              <div className="absolute inset-x-5 bottom-4">
                <p className="text-[11px]/[16.5px] font-bold tracking-[2.2px] text-mist uppercase">
                  {profile.position}
                </p>
                <p className="pt-1 font-display text-[28px]/[42px] font-extrabold tracking-[-0.7px] text-white">
                  {profile.name}
                </p>
                <p className="pt-0.5 text-sm/5 text-white/70">
                  {profile.age} · {profile.club}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 px-2 pt-3 pb-2">
              {[
                ["Height", profile.height],
                ["Foot", profile.foot],
                ["Level", profile.level],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-white/[0.07] px-3 py-2.5">
                  <p className="text-[10px]/[15px] font-semibold tracking-[0.5px] text-white/45 uppercase">
                    {label}
                  </p>
                  <p className="pt-0.5 text-sm/5 font-semibold text-white">{value}</p>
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

            <div className="absolute top-20 -left-12 z-10 hidden w-max min-w-[196px] rounded-2xl border border-white/10 bg-[#0b1d33]/90 p-3.5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] backdrop-blur-lg lg:block">
              <p className="text-[10px]/[15px] font-semibold tracking-[0.5px] text-white/45 uppercase">
                {profile.claimLabel}
              </p>
              <p className="flex items-center gap-2 pt-1 text-sm/5 font-semibold text-white">
                <span className="size-2 shrink-0 rounded-full bg-mist" aria-hidden />
                {profile.claimText}
              </p>
            </div>
            <div className="absolute top-[338px] -right-6 z-10 hidden w-[139px] rounded-2xl bg-primary p-3.5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] lg:block">
              <p className="text-[10px]/[15px] font-bold tracking-[0.5px] text-white/60 uppercase">
                {profile.ppmLabel}
              </p>
              <p className="flex items-center gap-2 pt-1 text-sm/5 font-bold whitespace-nowrap text-white">
                <MessagesSquare className="size-4 shrink-0" aria-hidden />
                {profile.ppmText}
              </p>
            </div>
          </div>
        </ScaleIn>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-[#0b1d33]/60 backdrop-blur-xl lg:absolute lg:inset-x-0 lg:bottom-0">
        <ul className="mx-auto grid w-full max-w-[1280px] px-4 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
          {homePage.trustBar.map((item, i) => {
            const Icon = trustIcons[item.icon]
            return (
              <li
                key={item.title}
                className={`flex items-center gap-3 py-5 ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-6" : ""}`}
              >
                <Icon className="size-5 shrink-0 text-mist" aria-hidden />
                <div>
                  <p className="text-sm/5 font-semibold text-white">{item.title}</p>
                  <p className="text-xs/4 text-white/55">{item.description}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
