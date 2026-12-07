import type { Metadata } from "next"
import { ArrowRight, BadgeCheck, Briefcase, Eye, EyeOff, ShieldCheck, Timer, User, Users, Video } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import {
  Band,
  BandHeading,
  FaqSplit,
  FeatureTileGrid,
  MembershipCards,
  PageHero,
  PrivacyPanels,
} from "@/components/site/marketing/figma-blocks"
import { PillLink } from "@/components/site/marketing/pill-link"
import { RouteReady } from "@/components/transitions/route-ready"
import { playersPage } from "@/content/pages/players"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/players"

const featureIcons = [User, Video, BadgeCheck, ShieldCheck, Timer, Users, Briefcase]

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function PlayersPage() {
  const seo = await fetchPageSeo(PATH)
  const tiers = playersPage.tiers.map((tier) => ({
    ...tier,
    features: playersPage.tierFeatures,
    ctaLabel: "Create your profile",
    ctaHref: "/register/player",
  }))

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />
      <PageHero
        eyebrow={playersPage.eyebrow}
        title={playersPage.heading}
        lead={playersPage.lead}
        imageSrc="/images/marketing/players-hero.jpg"
        actions={
          <>
            <PillLink href="/register/player" variant="light" size="pill-lg">
              Create your profile
              <ArrowRight aria-hidden />
            </PillLink>
            <PillLink href="/how-it-works" variant="glass" size="pill-lg">
              How it works
            </PillLink>
          </>
        }
      />
      <Band>
        <BandHeading eyebrow={playersPage.featuresEyebrow} title={playersPage.featuresHeading} />
        <FeatureTileGrid
          className="mt-12"
          items={playersPage.features.map((item, index) => ({ ...item, icon: featureIcons[index] }))}
        />
      </Band>
      <Band tone="mist">
        <BandHeading eyebrow={playersPage.privacyEyebrow} title={playersPage.privacyHeading} />
        <div className="mt-12">
          <PrivacyPanels
            visible={playersPage.visible}
            hidden={playersPage.hidden}
            visibleIcon={Eye}
            hiddenIcon={EyeOff}
          />
        </div>
      </Band>
      <Band>
        <BandHeading
          eyebrow={playersPage.pricingEyebrow}
          title={playersPage.pricingHeading}
          lead={playersPage.pricingLead}
        />
        <div className="mt-12">
          <MembershipCards tiers={tiers} />
        </div>
      </Band>
      <Band tone="mist">
        <FaqSplit eyebrow={playersPage.faqEyebrow} title={playersPage.faqHeading} items={playersPage.faq} />
      </Band>
    </main>
  )
}
