import type { Metadata } from "next"
import { ArrowRight, Bookmark, FilePen, Search, ShieldCheck, Users, Video } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { ClubFees } from "@/components/site/marketing/club-fees"
import {
  Band,
  BandHeading,
  FeatureTileGrid,
  GlowPanel,
  PageHero,
} from "@/components/site/marketing/figma-blocks"
import { PillLink } from "@/components/site/marketing/pill-link"
import { RouteReady } from "@/components/transitions/route-ready"
import { clubsPage } from "@/content/pages/clubs"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/clubs"

const toolIcons = [Search, Video, Bookmark, FilePen, ShieldCheck, Users]

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function ClubsPage() {
  const seo = await fetchPageSeo(PATH)

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />
      <PageHero
        eyebrow={clubsPage.eyebrow}
        title={clubsPage.heading}
        lead={clubsPage.lead}
        imageSrc="/images/marketing/clubs-hero.jpg"
        actions={
          <>
            <PillLink href="/founding-clubs" variant="light" size="pill-lg">
              Activate your club
              <ArrowRight aria-hidden />
            </PillLink>
            <PillLink href="/contact" variant="outline" size="pill-lg">
              Talk to our team
            </PillLink>
          </>
        }
      />
      <Band>
        <BandHeading eyebrow={clubsPage.toolsEyebrow} title={clubsPage.toolsHeading} />
        <FeatureTileGrid
          className="mt-12"
          items={clubsPage.tools.map((item, index) => ({ ...item, icon: toolIcons[index] }))}
        />
      </Band>
      <Band tone="mist">
        <BandHeading
          eyebrow={clubsPage.feesEyebrow}
          title={clubsPage.feesHeading}
          lead={clubsPage.feesLead}
          leadClassName="text-[#45556C]"
        />
        <div className="mt-12">
          <ClubFees />
        </div>
      </Band>
      <GlowPanel
        title={clubsPage.cta.title}
        lead={clubsPage.cta.lead}
        action={
          <>
            <PillLink href="/founding-clubs" variant="light" size="pill-lg">
              Activate your club
            </PillLink>
            <PillLink href="/contact" variant="outline" size="pill-lg">
              Talk to our team
            </PillLink>
          </>
        }
      />
    </main>
  )
}
