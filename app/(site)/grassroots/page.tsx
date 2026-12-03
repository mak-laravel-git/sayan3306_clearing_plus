import type { Metadata } from "next"
import { HeartPulse, Scale, Sprout } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { BlockHeading, CtaBanner, DarkHero } from "@/components/site/marketing/inner-page-blocks"
import { RouteReady } from "@/components/transitions/route-ready"
import { grassrootsPage } from "@/content/pages/grassroots"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/grassroots"

const steps = [
  {
    n: "01",
    icon: Sprout,
    title: "Player signs",
    description: "A player nominates their grassroots club when registering, then signs with a club through Clearing+.",
  },
  {
    n: "02",
    icon: Scale,
    title: "Club pays the placement fee",
    description: "The club pays the Player Placement Fee on signing (the greater of £3,000 or 10% of first-year contract value). The player pays nothing.",
  },
  {
    n: "03",
    icon: HeartPulse,
    title: "5% to the player’s grassroots club",
    description: "5% of that Player Placement Fee is paid to the grassroots club the player nominated.",
  },
] as const

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function GrassrootsPage() {
  const seo = await fetchPageSeo(PATH)

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />

      <DarkHero
        eyebrow={grassrootsPage.eyebrow}
        title={grassrootsPage.heading}
        lead={grassrootsPage.lead}
        imageSrc="/images/marketing/grassroots-hero.jpg"
      />

      <section className="w-full bg-white py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <BlockHeading eyebrow={grassrootsPage.principlesHeading} title="Player signs → club pays → 5% to grassroots." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(({ n, icon: Icon, title, description }) => (
              <li key={n} className="rounded-3xl border border-[#E2E8F0] bg-[#F5F7FA] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold text-primary">{n}</span>
                  <Icon className="size-5 text-secondary" aria-hidden />
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-secondary">{title}</h3>
                <p className="mt-2 text-sm text-[#45556C]">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner title={grassrootsPage.cta.title} lead={grassrootsPage.cta.lead} primary={{ href: "/contact", label: "Is your grassroots club registered? Get in touch" }} secondary={{ href: "/register", label: "Create your profile" }} />
    </main>
  )
}
