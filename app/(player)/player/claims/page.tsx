import type { Route } from "next"

import { DashboardSectionCard, PortalWelcomeBanner } from "@/components/portal/portal-dashboard"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { requirePortal } from "@/lib/auth/dal"

const claims = [
  {
    id: "CLM-2051",
    club: "Ashford Rovers FC",
    type: "Trial invitation",
    stage: "PPM Review",
    updated: "Today",
  },
  {
    id: "CLM-2040",
    club: "Kingsmere United",
    type: "Discussion",
    stage: "Player Discussion",
    updated: "18 Feb 2026",
  },
]

export default async function PlayerClaimsPage() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="Player · My Claims"
        title="My Claims"
        subtitle="Every club interest is mediated by your PPM. You decide with them — clubs never message you directly by default."
        actions={
          <Link href={"/player/messages" as Route} className="inline-flex min-h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-cp-navy">
            Message PPM
          </Link>
        }
      />

      <DashboardSectionCard title="Active and recent">
        <ul className="divide-y divide-border/70">
          {claims.map((claim) => (
            <li key={claim.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
              <div>
                <p className="font-semibold text-foreground">
                  {claim.id} · {claim.club}
                </p>
                <p className="text-sm text-muted-foreground">
                  {claim.type} · Updated {claim.updated}
                </p>
              </div>
              <span className="rounded-full bg-cp-primary/10 px-3 py-1 text-xs font-semibold text-cp-primary">
                {claim.stage}
              </span>
            </li>
          ))}
        </ul>
      </DashboardSectionCard>
    </div>
  )
}
