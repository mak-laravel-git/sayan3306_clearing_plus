import type { Metadata } from "next"
import { Clock, Crown, MessageSquare, ShieldCheck, Users, Wallet } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { BenefitCards } from "@/components/site/marketing/benefit-cards"
import { DarkHero } from "@/components/site/marketing/inner-page-blocks"
import { FoundingClubsForm } from "@/components/site/marketing/founding-clubs-form"
import { RouteReady } from "@/components/transitions/route-ready"
import { Eyebrow } from "@/components/site/eyebrow"
import { foundingClubsPage } from "@/content/pages/founding-clubs"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/founding-clubs"

const benefits = [
  { icon: Wallet, title: "First-year licence credit", description: "A licence credit covering your first-year league licence fee." },
  { icon: Clock, title: "£100 Claim credit", description: "A £100 Claim credit, valid for 60 days from activation." },
  { icon: MessageSquare, title: "Product input sessions", description: "Regular sessions with our product and placement teams." },
  { icon: ShieldCheck, title: "Dedicated PPM contact", description: "A named Player Placement Manager for your club." },
  { icon: Crown, title: "Founding Club badge", description: "Recognition on your verified club profile." },
  { icon: Users, title: "Trusted search", description: "Consented profiles with welfare controls built in." },
] as const

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function FoundingClubsPage() {
  const seo = await fetchPageSeo(PATH)

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />

      <DarkHero
        eyebrow="Founding Clubs"
        title={
          <>
            835 clubs are pre-registered.{" "}
            <span className="text-[#8CA2BC]">Find your club and activate your licence credit.</span>
          </>
        }
        lead="Activate by 28 January 2027 via a secure, single-use link sent to your club’s official email. Receive a first-year league licence credit plus a £100 Claim credit (valid for 60 days from activation)."
        imageSrc="/images/marketing/founding-clubs-hero.jpg"
      />

      <section className="w-full bg-white py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <Eyebrow className="text-[11px]/[16.5px] font-bold tracking-[0.2em] before:w-7">
            {foundingClubsPage.benefitsHeading}
          </Eyebrow>
          <h2 className="font-display mt-4 max-w-3xl text-3xl/[1.03] font-extrabold tracking-[-0.035em] text-[#081526] md:text-5xl/[49.44px]">
            Licence credit, Claim credit and a dedicated PPM.
          </h2>
          <div className="mt-12">
            <BenefitCards items={benefits} />
          </div>
        </div>
      </section>

      <section id="find-club" className="w-full bg-[#F5F7FA] py-16 md:py-28">
        <div className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="text-[11px]/[16.5px] font-bold tracking-[0.2em] before:w-7">Find your club</Eyebrow>
            <h2 className="font-display mt-4 text-3xl/[1.03] font-extrabold tracking-[-0.035em] text-secondary md:text-5xl/[49.44px]">
              {foundingClubsPage.finderHeading}
            </h2>
            <p className="mt-5 text-lg/[29.25px] text-[#45556C]">{foundingClubsPage.finderLead}</p>
            <p className="mt-3 text-[15px]/[22.5px] text-[#314158]">{foundingClubsPage.finderHint}</p>
            <ul className="mt-8 space-y-3 text-[15px]/[22.5px] text-[#314158]">
              <li>Continent → Country → League → Club</li>
              <li>Or search for the closest match</li>
              <li>Deadline: 28 January 2027</li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <FoundingClubsForm />
          </div>
        </div>
      </section>
    </main>
  )
}
