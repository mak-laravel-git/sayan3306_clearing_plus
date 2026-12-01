import type { Metadata } from "next"
import { Clock, Crown, MessageSquare, Search, ShieldCheck, Users } from "lucide-react"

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
  { icon: Crown, title: "Founding Club badge", description: "Permanent recognition on your verified club profile." },
  { icon: Clock, title: "Free membership period", description: "A free period with an agreed end date, set individually for each club." },
  { icon: Search, title: "Early access", description: "Priority access to newly verified players in your region." },
  { icon: Users, title: "Reduced player fees", description: "Players released from Founding/member academies pay £24.99 per year." },
  { icon: MessageSquare, title: "Product input", description: "Regular sessions with our product and placement teams." },
  { icon: ShieldCheck, title: "Dedicated PPM contact", description: "A named Player Placement Manager for your club." },
] as const

const applySteps = [
  "Submit your application",
  "Verification & safeguarding checks",
  "Agree your free-period end date",
  "Go live as a Founding Club",
]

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
        eyebrow="Founding Clubs Programme"
        title={
          <>
            Shape the platform. <span className="text-[#8CA2BC]">Lead the way.</span>
          </>
        }
        lead="A limited group of verified clubs will help define how Clearing+ supports released academy players — with a free membership period and early access."
        imageSrc="/images/marketing/founding-clubs-hero.jpg"
      />

      <section className="w-full bg-white py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <Eyebrow className="text-[11px]/[16.5px] font-bold tracking-[0.2em] before:w-7">Programme benefits</Eyebrow>
          <h2 className="font-display mt-4 max-w-3xl text-3xl/[1.03] font-extrabold tracking-[-0.035em] text-[#081526] md:text-5xl/[49.44px]">
            Recognition, access and a real voice.
          </h2>
          <div className="mt-12">
            <BenefitCards items={benefits} />
          </div>
        </div>
      </section>

      <section id="apply" className="w-full bg-[#F5F7FA] py-16 md:py-28">
        <div className="mx-auto grid w-full max-w-[1280px] gap-12 px-6 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="text-[11px]/[16.5px] font-bold tracking-[0.2em] before:w-7">Apply</Eyebrow>
            <h2 className="font-display mt-4 text-3xl/[1.03] font-extrabold tracking-[-0.035em] text-secondary md:text-5xl/[49.44px]">
              Express interest in a Founding Club place.
            </h2>
            <p className="mt-5 text-lg/[29.25px] text-[#45556C]">
              Places are limited and subject to club verification. Applying does not commit your club to anything.
            </p>
            <ol className="mt-8 space-y-3">
              {applySteps.map((step, index) => (
                <li key={step} className="flex items-center gap-3 text-[15px]/[22.5px] text-[#314158]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs/4 font-bold text-white">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <FoundingClubsForm />
          </div>
        </div>
      </section>
    </main>
  )
}
