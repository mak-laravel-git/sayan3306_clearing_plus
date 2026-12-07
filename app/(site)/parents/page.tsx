import type { Metadata } from "next"
import { ArrowRight, Building2, Fingerprint, HeartHandshake, LifeBuoy, Lock, MessagesSquare, Sprout, Video } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import {
  AlertNotice,
  Band,
  BandHeading,
  FeatureTileGrid,
  GlowPanel,
  PageHero,
  StepTileGrid,
} from "@/components/site/marketing/figma-blocks"
import { PillLink } from "@/components/site/marketing/pill-link"
import { RouteReady } from "@/components/transitions/route-ready"
import { parentsPage } from "@/content/pages/parents"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/parents"

const safeguardingIcons = [Building2, MessagesSquare, Lock, Video, Fingerprint, LifeBuoy, Sprout, HeartHandshake]

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function ParentsPage() {
  const seo = await fetchPageSeo(PATH)

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />
      <PageHero
        eyebrow={parentsPage.eyebrow}
        title={parentsPage.heading}
        lead={parentsPage.lead}
        imageSrc="/images/marketing/parents-hero.jpg"
        actions={
          <>
            <PillLink href="/register/player" variant="light" size="pill-lg">
              Preview guardian dashboard
              <ArrowRight aria-hidden />
            </PillLink>
            <PillLink href="/contact" variant="outline" size="pill-lg">
              Talk to our team
            </PillLink>
          </>
        }
      />
      <Band>
        <BandHeading
          eyebrow={parentsPage.consentEyebrow}
          title={parentsPage.consentHeading}
          lead={parentsPage.consentLead}
          leadClassName="text-[#45556C]"
        />
        <StepTileGrid className="mt-12" items={parentsPage.consentSteps} />
      </Band>
      <Band>
        <BandHeading eyebrow={parentsPage.feesEyebrow} title="Fees for families" lead={parentsPage.feesText} leadClassName="text-[#45556C]" />
      </Band>
      <Band tone="navy">
        <BandHeading tone="light" eyebrow={parentsPage.safeguardingEyebrow} title={parentsPage.safeguardingHeading} />
        <FeatureTileGrid
          className="mt-12"
          tone="dark"
          items={parentsPage.safeguarding.map((item, index) => ({ ...item, icon: safeguardingIcons[index] }))}
        />
        <AlertNotice className="mt-10">
          {parentsPage.emergencyPrefix}
          <strong className="font-bold">{parentsPage.emergencyNumber}</strong>
          {parentsPage.emergencySuffix}
        </AlertNotice>
      </Band>
      <GlowPanel
        title={parentsPage.dashboardCta.title}
        lead={parentsPage.dashboardCta.lead}
        action={
          <PillLink href="/register/player" variant="light" size="pill-lg">
            Open guardian preview
          </PillLink>
        }
      />
    </main>
  )
}
