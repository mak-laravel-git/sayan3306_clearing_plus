"use client"

import Image from "next/image"
import { ArrowUpRight, BadgeCheck, Check } from "lucide-react"

import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { jobPlusUrl } from "@/content/site"
import { Section } from "@/components/site/section"
import { PillLink } from "@/components/site/marketing/pill-link"

export function HomeJobPlus() {
  const { jobPlus } = homePage

  return (
    <Section
      tone="transparent"
      className="bg-white"
      innerClassName="max-w-[1280px] px-4 py-16 md:px-8 lg:py-32"
    >
        <SectionReveal>
          <div className="relative overflow-hidden rounded-[32px] bg-[#0F1216] text-white">
            <div className="grid lg:grid-cols-2">
              <div className="relative z-10 px-6 py-12 md:px-16 md:py-16">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/85">
                  <span className="flex size-5 items-center justify-center rounded-full bg-emerald-400/20 text-[0.65rem] font-bold text-emerald-300">
                    J+
                  </span>
                  {jobPlus.badge}
                </p>
                <h2 className="mt-5 font-display text-4xl/[1.03] font-extrabold tracking-[-0.035em] md:text-5xl">
                  {jobPlus.headingBefore}
                  <em className="font-[family-name:var(--font-instrument-serif)] text-[1.1em] font-normal text-[#34D399] italic">
                    {jobPlus.headingEmphasize}
                  </em>
                  {jobPlus.headingAfter}
                </h2>
                <p className="mt-5 max-w-md text-base/[26px] text-white/60">
                  {jobPlus.lead}
                </p>
                <ul className="mt-6 space-y-3">
                  {jobPlus.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-white/80">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                        <Check className="size-3.5" strokeWidth={2.5} aria-hidden />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <PillLink href={jobPlusUrl()} variant="primary" className="mt-8" external>
                  {jobPlus.cta.label}
                  <ArrowUpRight className="size-4" aria-hidden />
                </PillLink>
              </div>

              <div className="relative min-h-[22rem]">
                <Image
                  src="/marketing/job-plus-team.jpg"
                  alt=""
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#121417] via-[#121417]/55 to-transparent lg:via-[#121417]/2" />
                <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-white p-4 text-foreground shadow-xl sm:left-auto sm:w-72">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/people/marcus-bennett.jpg"
                      alt=""
                      width={44}
                      height={44}
                      className="size-11 shrink-0 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold">{jobPlus.profile.name}</p>
                      <p className="text-xs text-muted-foreground">{jobPlus.profile.role}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {jobPlus.profile.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-emerald-50 px-2 py-0.5 text-[0.65rem] font-semibold text-emerald-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
                    <BadgeCheck className="size-3.5" aria-hidden />
                    {jobPlus.profile.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
    </Section>
  )
}
