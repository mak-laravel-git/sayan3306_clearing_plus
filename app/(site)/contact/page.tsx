import type { Metadata } from "next"
import { Building2, Mail, Phone, ShieldCheck, type LucideIcon } from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { ContactForm } from "@/components/site/contact-form"
import { Eyebrow } from "@/components/site/eyebrow"
import { Container } from "@/components/site/section"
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
  { icon: Phone, label: "Office hours", value: "Mon–Fri, 9:00–17:30 (UK)" },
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

      <section className="bg-secondary text-white">
        <Container size="figma" className="py-20 md:py-[143px]">
          <Eyebrow size="figma" tone="mist">
            Contact
          </Eyebrow>
          <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.5rem,1.2rem+4.5vw,4.5rem)]/[1.02] font-extrabold tracking-[-0.035em]">
            Let&apos;s talk.
          </h1>
          <p className="mt-6 max-w-2xl text-lg/[29px] text-white/65">
            Questions from players, families, clubs, employers and media are all welcome. We aim to reply within two
            working days.
          </p>
        </Container>
      </section>

      <section className="bg-[#F5F7FA]">
        <Container size="figma" className="grid gap-8 py-16 md:py-28 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
            {details.map(({ icon: Icon, label, value, href }) => (
              <Card key={label} className="gap-0 rounded-3xl border border-[#E2E8F0] bg-white py-0 shadow-none ring-0">
                <CardContent className="flex items-center gap-4 p-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm/5 font-semibold text-[#62748E]">{label}</p>
                    {href ? (
                      <a href={href} className="block text-base/6 font-semibold break-words text-[#0b1d33] hover:text-primary">
                        {value}
                      </a>
                    ) : (
                      <p className="text-base/6 font-semibold text-[#0b1d33]">{value}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
            <p className="px-1 text-xs/4 text-[#62748E]">In the UK, call <a href="tel:999" className="font-semibold underline">999</a> if someone is in immediate danger.</p>
          </div>

          <Card className="gap-0 rounded-3xl border border-[#E2E8F0] bg-white py-0 shadow-none ring-0 lg:col-span-8">
            <CardContent className="p-6 md:p-8">
              <ContactForm email={site.email ?? "hello@clearingplus.com"} />
            </CardContent>
          </Card>
        </Container>
      </section>
    </main>
  )
}
