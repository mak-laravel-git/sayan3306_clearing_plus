"use client"

import Image from "next/image"
import { Check } from "lucide-react"

import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionHeading } from "@/components/site/marketing/section-heading"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { homePage } from "@/content/pages/home"
import { cn } from "cn"
import { Container } from "@/components/site/section"

export function HomeAudiences() {
  return (
    <section className="overflow-hidden bg-white">
      <Container className="flex flex-col gap-20 md:gap-28">
        {homePage.audiences.map((audience, index) => {
          const reverse = Boolean(audience.reverse)
          const badgeCorner = audience.badge ?? (reverse ? "bl" : "br")

          return (
            <div
              key={audience.number}
              className={cn(
                "relative grid gap-10 md:items-start md:gap-12 lg:gap-16",
                // Image column slightly narrower so text keeps more width
                reverse
                  ? "md:grid-cols-[1.2fr_0.8fr]"
                  : "md:grid-cols-[0.8fr_1.2fr]",
              )}
            >
              <div
                className={cn(
                  "pointer-events-none absolute bottom-10 h-36 w-52 rounded-full bg-[#3222C2]/14 blur-[72px]",
                  reverse ? "left-2 md:left-[40%]" : "left-[48%] md:left-[50%]",
                )}
                aria-hidden
              />

              <SectionReveal
                kind={reverse ? "right" : "left"}
                className={cn(reverse && "md:order-2")}
              >
                <div
                  className={cn(
                    "relative w-full max-w-[26rem] lg:max-w-[28rem]",
                    reverse ? "md:ml-auto" : "md:mr-auto",
                    badgeCorner === "bl"
                      ? "pb-6 pl-6 sm:pb-7 sm:pl-7"
                      : "pr-6 pb-6 sm:pr-7 sm:pb-7",
                  )}
                >
                  <div className="overflow-hidden rounded-[1.5rem]">
                    <Image
                      src={audience.image}
                      alt=""
                      width={720}
                      height={540}
                      className={cn(
                        "aspect-[4/3] w-full object-cover",
                        audience.number === "01" && "object-[center_20%]",
                        audience.number === "02" && "object-[center_35%]",
                        audience.number === "03" && "object-[center_45%]",
                      )}
                      sizes="(max-width: 768px) 100vw, 28rem"
                      priority={index === 0}
                    />
                  </div>

                  {/*
                    Number card hangs past the image corner:
                    01 / 03 → bottom-right · 02 → bottom-left
                  */}
                  <div
                    className={cn(
                      "absolute z-10 flex min-w-[6.5rem] flex-col items-start rounded-[0.85rem] bg-[#0B1B33] px-3.5 py-3 text-left shadow-[0_16px_32px_rgba(8,21,38,0.42)]",
                      badgeCorner === "bl" ? "bottom-0 left-0" : "right-0 bottom-0",
                    )}
                  >
                    <span className="font-display w-full text-left text-[1.75rem] leading-none font-semibold tracking-tight text-white md:text-[1.95rem]">
                      {audience.number}
                    </span>
                    <span className="mt-1.5 w-full max-w-[9.5rem] text-left text-[0.55rem] leading-tight font-semibold tracking-[0.14em] text-[#A7B4D0] uppercase">
                      {audience.label}
                    </span>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal
                kind={reverse ? "left" : "right"}
                delay={0.06}
                className={cn(reverse && "md:order-1")}
              >
                <div className="relative text-left md:pt-2">
                  <SectionHeading
                    className="max-w-none text-left"
                    eyebrow={audience.eyebrow}
                    title={audience.title}
                  />
                  <ul className="mt-6 space-y-3.5 text-left">
                    {audience.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-left text-sm leading-6 text-secondary/75 md:text-base"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                          <Check className="size-3" strokeWidth={3} aria-hidden />
                        </span>
                        <span className="text-left">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap justify-start gap-3">
                    <PillLink href={audience.primary.href} variant="primary">
                      {audience.primary.label} →
                    </PillLink>
                    {"secondary" in audience && audience.secondary ? (
                      <PillLink href={audience.secondary.href} variant="ghost">
                        {audience.secondary.label}
                      </PillLink>
                    ) : null}
                  </div>
                </div>
              </SectionReveal>
            </div>
          )
        })}
      </Container>
    </section>
  )
}
