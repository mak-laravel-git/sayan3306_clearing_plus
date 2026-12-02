import type { Metadata } from "next"
import { SeoJsonLd } from "@/components/seo/json-ld"
import { FaqAccordion } from "@/components/site/marketing/faq-accordion"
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
import { Section } from "@/components/site/section"
import { ArrowRight } from "lucide-react"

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
      <HomeSteps />
      <HomeJourney />
      <HomeAudiences />
      <HomePpm />
      <HomeSafety />
      <HomeFounding />
      <HomeImpact />
      <HomeJobPlus />

      <Section
        tone="transparent"
        className="bg-[#F5F7FA]"
        innerClassName="grid max-w-[1280px] gap-10 px-4 py-16 md:px-8 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-32"
      >
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow={homePage.faqEyebrow}
            title={homePage.faqHeading}
            lead={homePage.faqLead}
          />
          <SectionReveal delay={0.08}>
            <PillLink href={homePage.faqContactHref} variant="primary" size="pill-lg" className="mt-8" external>
              Contact us
              <ArrowRight className="size-4" aria-hidden />
            </PillLink>
          </SectionReveal>
        </div>
        <FaqAccordion items={homePage.faq} className="lg:col-span-8" />
      </Section>

      <HomeFinalCta />
    </main>
  )
}
