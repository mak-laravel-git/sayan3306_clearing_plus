"use client"

import Image from "next/image"
import { ArrowUpRight, BadgeCheck, Check } from "lucide-react"

import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { jobPlusUrl } from "@/content/site"

export function HomeJobPlus() {
  const { jobPlus } = homePage

  return (
    <section className="bg-white">
      <div className="cp-section">
        <SectionReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0f1419] text-white">
            <div className="grid lg:grid-cols-2">
              <div className="relative z-10 px-6 py-10 md:px-10 md:py-12">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                  <span className="flex size-5 items-center justify-center rounded-full bg-emerald-400/20 text-[0.65rem] font-bold text-emerald-300">
                    J+
                  </span>
                  {jobPlus.badge}
                </p>
                <h2 className="font-display mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
                  {jobPlus.headingBefore}
                  <em className="font-serif text-emerald-300 not-italic italic">{jobPlus.headingEmphasize}</em>
                  {jobPlus.headingAfter}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/70 md:text-base">
                  {jobPlus.lead}
                </p>
                <ul className="mt-6 space-y-3">
                  {jobPlus.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-white/80">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                        <Check className="size-3.5" aria-hidden />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href={jobPlusUrl()}
                  target="_blank"
                  rel="noopener"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-cp-primary px-5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(50,34,194,0.45)] transition-colors hover:bg-cp-primary/90"
                >
                  {jobPlus.cta.label}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>

              <div className="relative min-h-[20rem]">
                <Image
                  src="/marketing/job-plus-panel.jpg"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f1419] via-[#0f1419]/35 to-transparent lg:via-[#0f1419]/15" />
                <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-white p-4 text-cp-ink shadow-xl sm:left-auto sm:w-72">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-full bg-cp-paper text-sm font-bold text-cp-navy">
                      MB
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{jobPlus.profile.name}</p>
                      <p className="text-xs text-cp-steel">{jobPlus.profile.role}</p>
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
                  <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-cp-primary">
                    <BadgeCheck className="size-3.5" aria-hidden />
                    {jobPlus.profile.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
