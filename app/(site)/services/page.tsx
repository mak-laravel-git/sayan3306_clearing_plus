import type { Metadata } from "next"
import type { Route } from "next"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { SectionEyebrow } from "@/components/site/marketing/section-eyebrow"
import { RouteReady } from "@/components/transitions/route-ready"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { services, servicesFaq, servicesPage } from "@/content/pages/services"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/services"

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function ServicesPage() {
  const seo = await fetchPageSeo(PATH)

  return (
    <main id="content" tabIndex={-1}>
      <RouteReady />
      <SeoJsonLd seo={seo} />

      <div className="cp-section max-w-5xl">
        <Breadcrumbs identity={seo.identity} items={[{ name: "Services", path: PATH }]} />
        <SectionEyebrow>Programmes</SectionEyebrow>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-cp-navy">{servicesPage.title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{servicesPage.intro}</p>
      </div>

      <div className="cp-section space-y-10 pt-0">
        {services.map((service) => (
          <section key={service.slug} id={service.slug} className="cp-card scroll-mt-24 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="font-display text-2xl font-bold text-cp-navy">{service.title}</h2>
              <p className="mt-2 text-sm text-cp-primary">{service.short}</p>
            </div>
            <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {service.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <ul className="mt-4 list-disc space-y-1 pl-5">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <div className="bg-white">
        <div className="cp-section">
          <h2 className="font-display text-3xl font-bold text-cp-navy">Ways we keep it safe</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {servicesPage.approach.map((item) => (
              <article key={item.title} className="cp-card">
                <h3 className="font-semibold text-cp-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="cp-section grid gap-8 lg:grid-cols-2">
        <h2 className="font-display text-3xl font-bold text-cp-navy">{servicesFaq.heading}</h2>
        <div className="space-y-6">
          {servicesFaq.items.map((item) => (
            <div key={item.question} className="border-b border-cp-navy/10 pb-6">
              <h3 className="font-semibold text-cp-navy">{item.question}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="cp-section">
        <div className="rounded-3xl bg-cp-navy px-8 py-10 text-white md:px-12">
          <h2 className="font-display text-2xl font-bold">Not sure where to start?</h2>
          <p className="mt-2 max-w-xl text-white/70">Register interest as a player or club, or talk to us about founding membership.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={"/register" as Route} className="cp-pill cp-pill-primary">
              Register interest
            </Link>
            <Link href={"/contact" as Route} className="cp-pill cp-pill-outline">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
