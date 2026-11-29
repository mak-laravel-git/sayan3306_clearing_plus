import type { Metadata } from "next"
import { ArrowRight } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { FaqAccordion } from "@/components/site/marketing/faq-accordion"
import { FoundingCounter } from "@/components/site/marketing/founding-counter"
import { HomeAudiences } from "@/components/site/marketing/home-audiences"
import { HomeFinalCta } from "@/components/site/marketing/home-final-cta"
import { HomeFounding } from "@/components/site/marketing/home-founding"
import { HomeHero } from "@/components/site/marketing/home-hero"
import { HomeImpact } from "@/components/site/marketing/home-impact"
import { HomeJobPlus } from "@/components/site/marketing/home-job-plus"
import { HomeJourney } from "@/components/site/marketing/home-journey"
import { HomePpm } from "@/components/site/marketing/home-ppm"
import { HomeSafety } from "@/components/site/marketing/home-safety"
import { HomeSteps } from "@/components/site/marketing/home-steps"
import { PillLink } from "@/components/site/marketing/pill-link"
import { SectionHeading } from "@/components/site/marketing/section-heading"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { RouteReady } from "@/components/transitions/route-ready"
import { homePage } from "@/content/pages/home"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo("/"))
}

export default async function Home() {
  const seo = await fetchPageSeo("/")

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />

      <HomeHero />
      <FoundingCounter className="border-b border-cp-navy/10 bg-white" />
      <HomeSteps />
      <HomeJourney />
      <HomeAudiences />
      <HomePpm />
      <HomeSafety />
      <HomeFounding />
      <HomeImpact />
      <HomeJobPlus />

      <section className="bg-[#F5F7FA]">
        <div className="cp-section grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow={homePage.faqEyebrow}
              title={homePage.faqHeading}
              lead={homePage.faqLead}
            />
            <SectionReveal delay={0.08}>
              <PillLink href={homePage.faqContactHref} variant="primary" className="mt-6" external>
                Contact us
                <ArrowRight className="size-4" aria-hidden />
              </PillLink>
            </SectionReveal>
          </div>
          <FaqAccordion items={homePage.faq} />
        </div>
      </section>

      <HomeFinalCta />
    </main>
  )
}
