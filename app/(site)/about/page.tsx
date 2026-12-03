import type { Metadata } from "next"
import Image from "next/image"
import {
  Gift,
  Heart,
  Scale,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react"

import { SeoJsonLd } from "@/components/seo/json-ld"
import { Eyebrow } from "@/components/site/eyebrow"
import { PillLink } from "@/components/site/marketing/pill-link"
import { Container } from "@/components/site/section"
import { Card, CardContent } from "@/components/ui/card"
import { RouteReady } from "@/components/transitions/route-ready"
import { toMetadata } from "@/lib/seo/metadata"
import { fetchPageSeo } from "@/lib/seo/public"

const PATH = "/about"

const aboutPage = {
  heading: "Built for the moment football says “not this time”.",
  lead: "We connect players with verified club opportunities worldwide and with careers beyond the pitch through Job+.",
  missionHeading: "Every released player deserves a professional next step.",
  mission: [
    "Each year, many young players leave academy football. Their talent, discipline and commitment don't disappear — but the route forward is often unclear.",
    "Clearing+ provides a verified, safeguarded and transparent global platform where players are discovered by credible clubs worldwide, supported by Player Placement Managers, and encouraged to explore careers through Job+.",
  ],
  valuesHeading: "What guides every decision.",
  values: [
    { title: "Safety first", description: "Verification, consent and controlled contact are non-negotiable." },
    { title: "Player-centred", description: "We design every process around the player and their family." },
    { title: "Transparent", description: "Clear fees in GBP, clear rules, clear reporting." },
    { title: "Human support", description: "Real people review Claims and CVs — not just algorithms." },
    {
      title: "Give back",
      description:
        "5% of each paid Player Placement Fee goes to the grassroots club the player nominated when registering — once the Placement Fee has been paid.",
    },
    { title: "Ambitious", description: "We measure ourselves by successful placements and hires." },
  ],
  teamHeading: "The people behind every placement.",
  team: [
    { title: "Player Placement Managers", description: "Review Claims, manage communication and support trials and placements." },
    { title: "Safeguarding", description: "Led by a designated safeguarding lead with clear escalation routes." },
    { title: "Verification", description: "Checks players, guardians, clubs and employers before they go live." },
    { title: "Club & employer partnerships", description: "Onboards verified clubs and UK employers." },
  ],
  cta: {
    title: "Join the Clearing+ community.",
    lead: "Players, families, clubs and employers — there's a place for you.",
  },
}

const valueIcons: LucideIcon[] = [ShieldCheck, Users, Scale, Heart, Gift, Target]

const h2 =
  "font-display text-[clamp(2rem,1.2rem+2.5vw,3rem)]/[1.03] font-extrabold tracking-[-0.035em]"

export async function generateMetadata(): Promise<Metadata> {
  return toMetadata(await fetchPageSeo(PATH))
}

export default async function AboutPage() {
  const seo = await fetchPageSeo(PATH)

  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col">
      <RouteReady />
      <SeoJsonLd seo={seo} />

      <section className="relative isolate overflow-hidden bg-secondary text-white">
        <Image
          src="/images/marketing/about-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-30 object-cover opacity-40"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-20 bg-gradient-to-r from-[#081526] via-[#081526]/90 to-[#081526]/30"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#081526] to-transparent to-50%"
        />
        <Container size="figma" className="py-20 md:pt-44 md:pb-28">
          <Eyebrow size="figma" tone="mist">
            About us
          </Eyebrow>
          <h1 className="font-display mt-5 max-w-4xl text-[clamp(2.5rem,1.2rem+4.5vw,4.5rem)]/[1.02] font-extrabold tracking-[-0.035em]">
            {aboutPage.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-lg/[29px] text-white/65">{aboutPage.lead}</p>
        </Container>
      </section>

      <section className="bg-white">
        <Container size="figma" className="grid gap-10 py-16 md:py-28 lg:grid-cols-2 lg:gap-12">
          <div>
            <Eyebrow size="figma">Our mission</Eyebrow>
            <h2 className={`${h2} mt-4 text-secondary`}>{aboutPage.missionHeading}</h2>
          </div>
          <div className="space-y-5 text-lg/[29px] text-[#457B9C]">
            {aboutPage.mission.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#F5F7FA]">
        <Container size="figma" className="py-16 md:py-28">
          <div className="max-w-3xl">
            <Eyebrow size="figma">Our values</Eyebrow>
            <h2 className={`${h2} mt-4 text-[#081526]`}>{aboutPage.valuesHeading}</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutPage.values.map((item, index) => {
              const Icon = valueIcons[index] ?? ShieldCheck
              return (
                <Card
                  key={item.title}
                  className="gap-0 rounded-3xl border border-[#E2E8F0] bg-white py-0 shadow-none ring-0"
                >
                  <CardContent className="p-7">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-white">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="font-display mt-6 text-lg/7 font-bold text-[#081526]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px]/6 text-[#45556C]">{item.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container size="figma" className="py-16 md:py-28">
          <div className="max-w-3xl">
            <Eyebrow size="figma">Our teams</Eyebrow>
            <h2 className={`${h2} mt-4 text-secondary`}>{aboutPage.teamHeading}</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.team.map((member) => (
              <Card
                key={member.title}
                className="gap-0 rounded-3xl border-0 bg-primary py-0 shadow-none ring-0"
              >
                <CardContent className="p-7">
                  <h3 className="font-display text-lg/7 font-bold text-white">{member.title}</h3>
                  <p className="mt-2 text-sm/5 text-white/60">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container size="figma" className="pt-0 pb-16 md:pb-24">
          <div className="relative isolate overflow-hidden rounded-[36px] bg-secondary p-8 md:p-14">
            <div
              aria-hidden
              className="absolute -top-20 right-[-80px] -z-10 size-72 rounded-full bg-primary/20 blur-[90px]"
            />
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-[clamp(2rem,1.2rem+2.5vw,3rem)]/[1] font-extrabold tracking-[-0.025em] text-white">
                  {aboutPage.cta.title}
                </h2>
                <p className="mt-4 text-lg/7 text-white/60">{aboutPage.cta.lead}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <PillLink href="/register-interest" variant="light" size="pill-lg">
                  Register Interest
                </PillLink>
                <PillLink href="/contact" variant="glass" size="pill-lg">
                  Contact us
                </PillLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
