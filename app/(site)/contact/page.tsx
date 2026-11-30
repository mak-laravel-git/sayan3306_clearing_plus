import type { Metadata } from "next"
import { Building2, Clock, Mail, ShieldCheck, type LucideIcon } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { ContactForm } from "@/components/site/contact-form"
import { Eyebrow } from "@/components/site/eyebrow"
import { Section } from "@/components/site/section"
import { Card, CardContent } from "@/components/ui/card"
import { RouteReady } from "@/components/transitions/route-ready"
import { site } from "@/content/site"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/contact"

const details: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
  { icon: Mail, label: "General enquiries", value: "hello@clearingplus.com", href: "mailto:hello@clearingplus.com" },
  { icon: Building2, label: "Clubs & partnerships", value: "clubs@clearingplus.com", href: "mailto:clubs@clearingplus.com" },
  { icon: ShieldCheck, label: "Safeguarding", value: "safeguarding@clearingplus.com", href: "mailto:safeguarding@clearingplus.com" },
  { icon: Clock, label: "Office hours", value: "Mon–Fri, 9:00–17:30 (UK)" },
]

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function ContactPage() {
  const seo = await fetchPageSeo(PATH)

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
      <RouteReady />
      <SeoJsonLd seo={seo} />

      <Section tone="navy">
        <Eyebrow tone="light">Contact</Eyebrow>
        <h1 className="font-display mt-6 text-5xl font-extrabold tracking-[-0.04em] text-white md:text-7xl">
          Let&apos;s talk.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
          Questions from players, families, clubs, employers and media are all welcome. We aim to reply within two
          working days.
        </p>
      </Section>

      <Section tone="default">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-3">
            {details.map(({ icon: Icon, label, value, href }) => (
              <Card key={label} className="rounded-2xl py-0 ring-secondary/10">
                <CardContent className="flex items-center gap-4 p-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm font-semibold text-secondary hover:text-primary">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-secondary">{value}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            <p className="px-1 text-xs text-muted-foreground">Contact details are placeholders for this prototype.</p>
          </div>

          <Card className="rounded-3xl py-0 ring-secondary/10">
            <CardContent className="p-8">
              <ContactForm email={site.email ?? "hello@clearingplus.com"} />
            </CardContent>
          </Card>
        </div>
      </Section>
    </main>
  )
}
