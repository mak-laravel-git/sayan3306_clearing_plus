import type { Metadata } from "next"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { ClaimStepper } from "@/components/site/marketing/claim-stepper"
import { BlockHeading, CtaBanner, DarkHero } from "@/components/site/marketing/inner-page-blocks"
import { JourneyTabs } from "@/components/site/marketing/journey-tabs"
import { MembershipCards } from "@/components/site/marketing/membership-cards"
import { PillLink } from "@/components/site/marketing/pill-link"
import { RouteReady } from "@/components/transitions/route-ready"
import { howItWorksPage } from "@/content/pages/how-it-works"
import { playerPricingTiers } from "@/content/pricing"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/how-it-works"

const playerSteps = [
  {
    step: "STEP 01",
    title: "Register & build your profile",
    description:
      "Your Annual Player Registration Admin Fee is calculated automatically from your releasing club and country, and is paid at registration. It is refunded only if your validation fails.",
  },
  {
    step: "STEP 02",
    title: "Verification & guardian consent",
    description: "ID, eligibility and academy checks. Guardian consent if you are 16–17.",
  },
  {
    step: "STEP 03",
    title: "Become discoverable",
    description: "Verified clubs worldwide search and shortlist. Your contact details stay private.",
  },
] as const

const clubSteps = howItWorksPage.claimSteps.map((s, i) => ({
  step: `STEP ${String(i + 1).padStart(2, "0")}`,
  title: s.title,
  description: s.description,
}))

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function HowItWorksPage() {
  const seo = await fetchPageSeo(PATH)

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />

      <DarkHero
        eyebrow={howItWorksPage.eyebrow}
        title="A clear, safe route back into professional football."
        lead="From profile to placement, every step is verified, supported by a Player Placement Manager and transparent on registration admin fees."
        imageSrc="/images/marketing/how-it-works-hero.jpg"
        actions={
          <>
            <PillLink href="/register" variant="light" size="pill-lg">
              Register as a Player
            </PillLink>
            <PillLink href="/clubs" variant="glass" size="pill-lg">
              Register a Club
            </PillLink>
          </>
        }
      />

      <section className="w-full bg-[#F5F7FA] py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <JourneyTabs eyebrow="Step by step" title="The player journey" playerSteps={playerSteps} clubSteps={clubSteps} />
        </div>
      </section>

      <section className="w-full bg-white py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <BlockHeading
            eyebrow="The Claim workflow"
            title="Six stages, one accountable PPM."
            lead="A Claim is a club's formal expression of interest in a player. Here is how it moves through Clearing+."
          />
          <div className="mt-12">
            <ClaimStepper />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F5F7FA] py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <BlockHeading eyebrow="PLAYER REGISTRATION" title="Simple player registration admin fees, in GBP." />
          <div className="mt-12">
            <MembershipCards tiers={playerPricingTiers} />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Questions about the process?"
        lead="Our team can walk players, families and clubs through every step."
        primary={{ href: "/contact", label: "Contact us" }}
        secondary={{ href: "/register", label: "Register Interest" }}
      />
    </main>
  )
}
