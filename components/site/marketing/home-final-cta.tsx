"use client"

import Image from "next/image"
import type { Route } from "next"

import { FadeIn, SlideUp } from "@/components/animations"
import { PillLink } from "@/components/site/marketing/pill-link"
import { Container } from "@/components/site/section"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { homePage } from "@/content/pages/home"

export function HomeFinalCta() {
  const { finalCta } = homePage
  const [first, ...rest] = finalCta.title.split("next")

  return (
    <section className="relative isolate overflow-hidden bg-[#081526] text-white">
      <Image
        src="/marketing/final-cta-stadium.jpg"
        alt=""
        fill
        className="-z-20 object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-[#081526]/80" aria-hidden />
      <Container size="sm" className="max-w-[1280px] py-24 text-center md:px-8 lg:py-[200px]">
      <SlideUp>
        <h2 className="mx-auto max-w-3xl font-display text-5xl/[1] font-extrabold tracking-[-0.04em] md:text-[72px]/[72px]">
          {first}
          <span className="text-mist">next{rest.join("next")}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-base/6 text-white/70">{finalCta.lead}</p>
      </SlideUp>
      <FadeIn delay={0.1}>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <PillLink href={finalCta.actions[0].href} variant="light" size="pill-lg">
            {finalCta.actions[0].label}
          </PillLink>
          <PillLink href={finalCta.actions[1].href} variant="glass" size="pill-lg">
            {finalCta.actions[1].label}
          </PillLink>
          <Link
            href={finalCta.actions[2].href as Route}
            className="inline-flex h-12 items-center justify-center px-6 text-[15px]/[22.5px] font-semibold text-white hover:underline"
          >
            {finalCta.actions[2].label}
          </Link>
        </div>
      </FadeIn>
      </Container>
    </section>
  )
}
