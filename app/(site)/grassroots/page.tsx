import type { Metadata } from "next"
import { FileText, HeartPulse, Scale, Sprout } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { BlockHeading, CtaBanner, DarkHero } from "@/components/site/marketing/inner-page-blocks"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { RouteReady } from "@/components/transitions/route-ready"
import { grassrootsPage } from "@/content/pages/grassroots"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/grassroots"

const steps = [
  {
    n: "01",
    icon: Scale,
    title: "Player Placement Fees",
    description: "Player Placement Fees (payable by the club, NOT the player).",
  },
  {
    n: "02",
    icon: Sprout,
    title: "Nominate at registration",
    description:
      "When registering a player can nominate their grassroots football club to receive 5% of the Clearing+ Player Placement Fee once paid.",
  },
  {
    n: "03",
    icon: HeartPulse,
    title: "Allocate per club",
    description: "Each allocation is linked to the placement and the nominated grassroots club — not a regional pool.",
  },
  {
    n: "04",
    icon: FileText,
    title: "Quarterly report",
    description: "Manual payout recording and a clear quarterly report of amounts and recipients.",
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
          <BlockHeading eyebrow={grassrootsPage.principlesHeading} title="How 5% reaches nominated clubs." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <section className="w-full bg-[#F5F7FA] py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <BlockHeading eyebrow={grassrootsPage.tableHeading} title="Illustrative quarterly report." lead={grassrootsPage.tableNote} />
          <div className="mt-10 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white">
            <Table>
              <TableBody>
                {grassrootsPage.rows.map((row) => (
                  <TableRow key={row.period} className="hover:bg-transparent">
                    <TableCell className="px-4 sm:px-6 py-4 font-semibold">{row.period}</TableCell>
                    <TableCell className="hidden px-6 py-4 text-[#45556C] sm:table-cell">{row.focus}</TableCell>
                    <TableCell className="px-4 sm:px-6 py-4 font-bold">{row.allocated}</TableCell>
                    <TableCell className="px-4 sm:px-6 py-4">
                      <Badge variant="secondary">{row.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      <CtaBanner title={grassrootsPage.cta.title} lead={grassrootsPage.cta.lead} primary={{ href: "/register", label: "Register as a player" }} />
    </main>
  )
}
