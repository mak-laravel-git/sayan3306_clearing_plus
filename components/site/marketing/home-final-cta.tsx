"use client"

import Image from "next/image"

import { FadeIn, SlideUp } from "@/components/animations"
import { PillLink } from "@/components/site/marketing/pill-link"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { homePage } from "@/content/pages/home"
import type { Route } from "next"
import { Container } from "@/components/site/section"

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
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,#040b14_0%,rgba(8,21,38,0.72)_40%,rgba(8,21,38,0.72)_60%,#040b14_100%)]"
        aria-hidden
      />
      <Container className="relative z-10 py-24 text-center md:py-28">
        <SlideUp>
          <h2 className="font-display mx-auto max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
            {finalCta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/70">{finalCta.lead}</p>
        </SlideUp>
        <FadeIn delay={0.1}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 md:gap-4">
            <PillLink
              href={finalCta.actions[0].href}
              variant="light"
              className="shadow-[0_0_36px_rgba(255,255,255,0.4)]"
            >
              {finalCta.actions[0].label}
            </PillLink>
            <PillLink href={finalCta.actions[1].href} variant="outline">
              {finalCta.actions[1].label}
            </PillLink>
            <Link
              href={finalCta.actions[2].href as Route}
              className="min-h-11 px-3 text-sm font-semibold text-white hover:underline"
            >
              {finalCta.actions[2].label}
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
