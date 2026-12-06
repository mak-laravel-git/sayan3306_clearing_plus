import type { Metadata } from "next"
import type { Route } from "next"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { Breadcrumbs } from "@/components/site/breadcrumbs"
import { Eyebrow } from "@/components/site/eyebrow"
import { RouteReady } from "@/components/transitions/route-ready"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { services, servicesFaq, servicesPage } from "@/content/pages/services"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"
import { Container } from "@/components/site/section"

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

      <Container className="max-w-5xl">
        <Breadcrumbs identity={seo.identity} items={[{ name: "Services", path: PATH }]} />
        <Eyebrow>Programmes</Eyebrow>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-secondary">{servicesPage.title}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{servicesPage.intro}</p>
      </Container>

      <Container className="space-y-10 pt-0">
        {services.map((service) => (
          <section key={service.slug} id={service.slug} className="rounded-2xl border border-secondary/10 bg-card p-6 shadow-sm scroll-mt-24 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="font-display text-2xl font-bold text-secondary">{service.title}</h2>
              <p className="mt-2 text-sm text-primary">{service.short}</p>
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
      </Container>

      <div className="bg-white">
        <Container>
          <h2 className="font-display text-3xl font-bold text-secondary">Ways we keep it safe</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {servicesPage.approach.map((item) => (
              <article key={item.title} className="rounded-2xl border border-secondary/10 bg-card p-6 shadow-sm">
                <h3 className="font-semibold text-secondary">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </div>

      <Container className="grid gap-8 lg:grid-cols-2">
        <h2 className="font-display text-3xl font-bold text-secondary">{servicesFaq.heading}</h2>
        <div className="space-y-6">
          {servicesFaq.items.map((item) => (
            <div key={item.question} className="border-b border-secondary/10 pb-6">
              <h3 className="font-semibold text-secondary">{item.question}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container>
        <div className="rounded-3xl bg-secondary px-8 py-10 text-white md:px-12">
          <h2 className="font-display text-2xl font-bold">Not sure where to start?</h2>
          <p className="mt-2 max-w-xl text-white/70">Register interest as a player or club, or talk to us about founding membership.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={"/register-interest" as Route} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary/40 active:translate-y-px bg-primary text-white hover:bg-primary/90">
              Register interest
            </Link>
            <Link href={"/contact" as Route} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary/40 active:translate-y-px border border-white/70 bg-transparent text-white hover:bg-white/10">
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </main>
  )
}
