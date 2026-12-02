import type { Metadata } from "next"

import { PillLink } from "@/components/site/marketing/pill-link"
import { Container } from "@/components/site/section"
import { RouteReady } from "@/components/transitions/route-ready"

export const metadata: Metadata = {
  title: "Safeguarding",
  description: "How Clearing+ protects players and how to report a safeguarding concern.",
}

export default function SafeguardingPage() {
  return (
    <main id="content" className="flex-1">
      <RouteReady />
      <section className="bg-secondary py-16 text-white sm:py-24">
        <Container size="figma">
          <h1 className="font-display max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Safeguarding at Clearing+</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/80">
            Players and families can raise concerns about contact, messages or club conduct with our safeguarding team.
          </p>
        </Container>
      </section>
      <Container size="figma" className="grid gap-8 py-12 md:grid-cols-2 md:py-20">
        <section className="space-y-4 rounded-2xl border bg-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold">How club contact works</h2>
          <p className="max-w-prose text-muted-foreground">
            Clubs must go through the assigned Player Placement Manager. Any club-to-player conversation for a Claim must be monitored. A linked guardian must be included when the player is under 18.
          </p>
          <p className="max-w-prose text-muted-foreground">
            If a club or agent approaches you or your child directly, report what happened and keep any relevant messages.
          </p>
        </section>
        <section className="space-y-4 rounded-2xl border bg-card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold">Report a concern</h2>
          <p className="max-w-prose text-muted-foreground">
            Use Report a Concern in your Clearing+ account or email <a className="underline" href="mailto:safeguarding@clearingplus.com">safeguarding@clearingplus.com</a>.
          </p>
          <p className="font-medium">In the UK, call <a className="underline" href="tel:999">999</a> if someone is in immediate danger.</p>
          <PillLink href="/login" variant="primary">Sign in to Clearing+</PillLink>
        </section>
      </Container>
    </main>
  )
}
