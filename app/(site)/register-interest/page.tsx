import type { Metadata } from "next"

import { InterestForm } from "@/components/site/interest-form"
import { Container } from "@/components/site/section"
import { RouteReady } from "@/components/transitions/route-ready"
import { Card, CardContent } from "@/components/ui/card"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Register Interest",
  description: "Tell us who you are and where you are, and we will be in touch about Clearing+.",
}

export default function RegisterInterestPage() {
  return (
    <main id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
      <RouteReady />
      <section className="bg-secondary text-white">
        <Container size="figma" className="py-20 md:py-[120px]">
          <h1 className="font-display max-w-4xl text-[clamp(2.5rem,1.2rem+4.5vw,4.5rem)]/[1.02] font-extrabold tracking-[-0.035em]">
            Register your interest
          </h1>
          <p className="mt-6 max-w-2xl text-lg/[29px] text-white/65">
            Tell us who you are and where you are. We will be in touch as Clearing+ opens in your area.
          </p>
        </Container>
      </section>
      <section className="bg-[#F5F7FA]">
        <Container size="figma" className="py-16 md:py-24">
          <Card className="mx-auto max-w-3xl gap-0 rounded-3xl border border-[#E2E8F0] bg-white py-0 shadow-none ring-0">
            <CardContent className="p-6 md:p-8">
              <InterestForm email={site.email ?? "hello@clearingplus.com"} />
            </CardContent>
          </Card>
        </Container>
      </section>
    </main>
  )
}
