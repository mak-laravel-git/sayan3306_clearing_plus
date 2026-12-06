import type { Metadata } from "next"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { ClaimStepper } from "@/components/site/marketing/claim-stepper"
import { BlockHeading, CtaBanner, DarkHero } from "@/components/site/marketing/inner-page-blocks"
import { JourneyTabs, StepGrid } from "@/components/site/marketing/journey-tabs"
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
    description: "Create your football profile. Your Annual Player Registration Admin Fee is calculated from your releasing club and country.",
  },
  {
    step: "STEP 02",
    title: "Nominate your grassroots club",
    description: "Choose the grassroots club that receives 5% of your Player Placement Fee if you sign.",
  },
  {
    step: "STEP 03",
    title: "Eligibility & guardian consent",
    description: "ID, release letter and academy checks. Guardian consent if you are 16–17.",
  },
  {
    step: "STEP 04",
    title: "Submit & pay your registration fee",
    description: "Pay the Annual Player Registration Admin Fee when you submit your registration.",
  },
  {
    step: "STEP 05",
    title: "Verification review",
    description: "Our team reviews your registration. Fully refunded if your registration isn’t approved.",
  },
  {
    step: "STEP 06",
    title: "Become discoverable",
    description: "Verified clubs worldwide search and shortlist. Your contact details stay private.",
  },
] as const

const clubSteps = [
  { step: "STEP 01", title: "Find your club", description: "Search by continent, country, league or name." },
  { step: "STEP 02", title: "Activate with a code", description: "We send a single-use code to your club’s official email address." },
  { step: "STEP 03", title: "Accept the Club Terms", description: "Clubs agree not to approach players directly. Acceptance is recorded with date and version." },
  { step: "STEP 04", title: "Founding credit applied", description: "Activate by 28 January 2027 for a licence credit plus a £100 Claim credit valid for 60 days." },
  { step: "STEP 05", title: "Invite your staff", description: "Club Admins invite Club Users by email code." },
  { step: "STEP 06", title: "Search and submit Claims", description: "Search consented players, shortlist and submit Claims through the PPM." },
] as const

const claimSteps = howItWorksPage.claimSteps.map((s, i) => ({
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
        lead="From profile to placement, every step is verified, supported by a Player Placement Manager and transparent on fees."
        imageSrc="/images/marketing/how-it-works-hero.jpg"
        actions={
          <>
            <PillLink href="/register/player" variant="light" size="pill-lg">
              Register as a Player
            </PillLink>
            <PillLink href="/founding-clubs" variant="glass" size="pill-lg">
              Activate your club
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
          <div className="mt-8">
            <StepGrid items={claimSteps} />
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F5F7FA] py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <BlockHeading eyebrow="PLAYER REGISTRATION" title="Simple player registration admin fees, in GBP." lead="Paid when you submit your registration. Fully refunded if your registration isn’t approved. There are no other player fees." />
          <div className="mt-12">
            <MembershipCards tiers={playerPricingTiers} />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Questions about the process?"
        lead="Our team can walk players, families and clubs through every step."
        primary={{ href: "/contact", label: "Contact us" }}
        secondary={{ href: "/register-interest", label: "Register Interest" }}
      />
    </main>
  )
}
