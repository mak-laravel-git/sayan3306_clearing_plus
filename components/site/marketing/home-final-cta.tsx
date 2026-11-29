"use client"

import Image from "next/image"

import { FadeIn, SlideUp } from "@/components/animations"
import { PillLink } from "@/components/site/marketing/pill-link"
import { homePage } from "@/content/pages/home"

export function HomeFinalCta() {
  const { finalCta } = homePage

  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image
        src="/marketing/final-cta-stadium.jpg"
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[#081526]/82" aria-hidden />
      <div className="cp-section relative z-10 py-20 text-center md:py-24">
        <SlideUp>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">
            {finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/75">{finalCta.lead}</p>
        </SlideUp>
        <FadeIn delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PillLink
              href={finalCta.actions[0].href}
              variant="light"
              className="shadow-[0_0_32px_rgba(255,255,255,0.35)]"
            >
              {finalCta.actions[0].label}
            </PillLink>
            <PillLink href={finalCta.actions[1].href} variant="outline">
              {finalCta.actions[1].label}
            </PillLink>
            <PillLink
              href={finalCta.actions[2].href}
              variant="outline"
              className="border-transparent bg-transparent hover:bg-white/10"
            >
              {finalCta.actions[2].label}
            </PillLink>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
