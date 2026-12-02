import { SeoJsonLd } from "@/components/seo/json-ld"
import { Eyebrow } from "@/components/site/eyebrow"
import { Container } from "@/components/site/section"
import { RouteReady } from "@/components/transitions/route-ready"
import type { LegalPage } from "@/content/pages/legal"
import type { ResolvedSeo } from "@/lib/seo/types"

/** Copy straight from the Figma frames (placeholder legal pages for the prototype). */
const lead = "Placeholder page for the UI prototype. Final legal copy will be provided and approved separately."
const feesParagraph =
  "All fees referenced on the platform are charged in GBP. Players aged 16–17 require verified guardian consent. Club-to-player messaging is disabled by default and only enabled by a Player Placement Manager as a monitored, Claim-specific channel."

const figmaLegal: Record<string, { heading: string; audience: string; sections: readonly string[] }> = {
  "/terms": {
    heading: "Terms of Use",
    audience: "users of Clearing+ and Job+",
    sections: [
      "Introduction",
      "Eligibility & accounts",
      "Player registration & fees",
      "Club licences, Claims & placement fees",
      "Messaging & conduct",
      "Safeguarding",
      "Liability",
      "Changes to these terms",
    ],
  },
  "/privacy-policy": {
    heading: "Privacy Policy",
    audience: "personal information processed by Clearing+ and Job+",
    sections: [
      "Who we are",
      "Information we collect",
      "How we use information",
      "What clubs and employers can see",
      "Guardian consent for 16–17s",
      "Data retention",
      "Your rights",
      "Contact us",
    ],
  },
}

function sectionId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function LegalArticle({ page, path, seo }: { page: LegalPage; path: string; seo: ResolvedSeo }) {
  const figma = figmaLegal[path]
  const heading = figma?.heading ?? page.heading
  const sections = figma
    ? figma.sections.map((title) => ({
        heading: title,
        paragraphs: [
          `This section will describe ${title.charAt(0).toLowerCase() + title.slice(1)} for ${figma.audience}. Content will be written in plain English, reference UK data protection requirements where relevant, and explain how the rules apply to players, guardians, clubs, employers and staff.`,
          feesParagraph,
        ],
      }))
    : page.sections

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />

      <section className="bg-secondary text-white">
        <Container size="figma" className="py-20 md:py-[143px]">
          <Eyebrow size="figma" tone="mist">
            Legal
          </Eyebrow>
          <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.5rem,1.2rem+4.5vw,4.5rem)]/[1.02] font-extrabold tracking-[-0.035em]">
            {heading}
          </h1>
          <p className="mt-6 max-w-2xl text-lg/[29px] text-white/65">{figma ? lead : page.intro}</p>
          <span className="sr-only">Path {path}</span>
        </Container>
      </section>

      <section className="bg-white">
        <Container size="figma" className="grid gap-10 py-16 md:py-24 lg:grid-cols-12">
          <aside className="h-fit lg:sticky lg:top-24 lg:col-span-3">
            <div className="rounded-2xl border border-[#E2E8F0] p-5">
              <p className="text-[11px]/[16.5px] font-bold tracking-[0.16em] text-[#90A1B9] uppercase">Contents</p>
              <nav aria-label="On this page" className="mt-4">
                <ol className="flex flex-col gap-2.5">
                  {sections.map((section, index) => (
                    <li key={section.heading}>
                      <a
                        href={`#${sectionId(section.heading)}`}
                        className="block text-sm/5 text-[#45556C] hover:text-primary"
                      >
                        {index + 1}. {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          <article className="lg:col-span-9">
            {sections.map((section, index) => (
              <section
                key={section.heading}
                id={sectionId(section.heading)}
                className="scroll-mt-28 pt-10 first:pt-0"
              >
                <h2 className="font-display text-2xl/8 font-extrabold text-[#081526]">
                  {index + 1}. {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-base/[26px] text-[#45556C]">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </Container>
      </section>
    </main>
  )
}
