import type { Metadata } from "next"
import { FileText, HeartPulse, Scale, Sprout } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { BlockHeading, CtaBanner, DarkHero } from "@/components/site/marketing/inner-page-blocks"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { RouteReady } from "@/components/transitions/route-ready"
import { grassrootsPage } from "@/content/pages/grassroots"
import { site } from "@/content/site"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/grassroots"

const steps = [
  { n: "01", icon: Scale, title: "Eligible revenue", description: "Membership, licence, Claim and placement revenue." },
  { n: "02", icon: Sprout, title: "5% ring-fenced", description: "Set aside each month in a dedicated allocation." },
  { n: "03", icon: HeartPulse, title: "Quarterly allocation", description: "Allocations recorded by our team each quarter." },
  { n: "04", icon: FileText, title: "Published report", description: "A clear report of amounts and recipients." },
] as const

const report = [
  { period: "Q3 2025", revenue: "Eligible revenue £41,200", fenced: "£2,060 ring-fenced" },
  { period: "Q4 2025", revenue: "Eligible revenue £52,600", fenced: "£2,630 ring-fenced" },
  { period: "Q1 2026", revenue: "Eligible revenue £68,900", fenced: "£3,445 ring-fenced" },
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
        eyebrow="Give Back to Grassroots"
        title={
          <>
            5% back to the <span className="text-[#8CA2BC]">grassroots</span> game.
          </>
        }
        lead="Every player started somewhere. 5% of eligible Clearing+ platform revenue is ring-fenced to support grassroots football."
        imageSrc="/images/marketing/grassroots-hero.jpg"
      />

      <section className="w-full bg-white py-16 md:py-28">
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-8">
          <BlockHeading eyebrow="How it works" title="Transparent by design." />

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ n, icon: Icon, title, description }) => (
              <li key={n} className="rounded-3xl border border-[#E2E8F0] bg-white p-6">
                <span className="font-display text-sm/5 font-extrabold text-primary">{n}</span>
                <Icon className="mt-4 size-6 text-secondary" aria-hidden />
                <h3 className="font-display mt-4 text-lg/7 font-bold text-secondary">{title}</h3>
                <p className="mt-1.5 text-sm/5 text-[#45556C]">{description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 overflow-hidden rounded-3xl border border-[#E2E8F0]">
            <div className="flex items-center justify-between bg-[#F5F7FA] px-6 py-4">
              <h3 className="font-display text-base/6 font-bold text-secondary">{grassrootsPage.tableHeading}</h3>
              <Badge
                variant="outline"
                className="h-auto rounded-full border-transparent bg-white px-2.5 py-1 text-[11px]/[16.5px] font-semibold text-[#457B9C] ring-1 ring-[#E2E8F0]"
              >
                Example figures
              </Badge>
            </div>
            <Table className="table-fixed">
              <TableBody>
                {report.map((row) => (
                  <TableRow key={row.period} className="border-t border-[#F1F5F9] hover:bg-transparent">
                    <TableCell className="px-6 py-4 text-sm/5 font-semibold whitespace-normal text-secondary">
                      {row.period}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-sm/5 whitespace-normal text-[#457B9C]">{row.revenue}</TableCell>
                    <TableCell className="px-6 py-4 text-right text-sm/5 font-bold whitespace-normal text-secondary">
                      {row.fenced}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="pt-4 text-xs/4 text-[#457B9C]">
            Allocations are recorded and reported by the Clearing+ team. Recipients are announced in each quarterly report.
          </p>
        </div>
      </section>

      <CtaBanner
        glow="indigo"
        title="Know a grassroots cause we should hear about?"
        lead="Members can nominate grassroots clubs and programmes for future allocations."
        primary={{
          href: site.email ? `mailto:${site.email}` : "/contact",
          label: "Get in touch",
          external: Boolean(site.email),
        }}
      />
    </main>
  )
}
