import type { Route } from "next"

import { DashboardSectionCard, PortalWelcomeBanner } from "@/components/portal/portal-dashboard"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { requirePortal } from "@/lib/auth/dal"

const queue = [
  {
    id: "CLM-2051",
    line: "Jordan Ellis ← Ashford Rovers FC",
    meta: "Trial invitation · 10 Mar 2026 · Sarah Okafor",
    status: "PPM Review",
  },
  {
    id: "CLM-2045",
    line: "Noah Fischer ← SV Rheinau",
    meta: "Contract offer · 11 Mar 2026 · Unassigned",
    status: "Submitted",
  },
  {
    id: "CLM-2042",
    line: "Rhys Morgan ← Harbour Town FC",
    meta: "Trial invitation · 12 Mar 2026 · Unassigned",
    status: "Submitted",
  },
]

export default async function PpmClaimsPage() {
  await requirePortal("ppm")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="PPM · Claim Review Queue"
        title="Claim Review Queue"
        subtitle="Credibility checks before players are contacted. Assign, review, then move to discussion or decline."
        actions={
          <Link href={"/ppm/assigned" as Route} className="inline-flex min-h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-cp-navy">
            My assigned Claims
          </Link>
        }
      />

      <DashboardSectionCard title="Needs review">
        <ul className="divide-y divide-border/70">
          {queue.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
              <div>
                <p className="font-semibold">
                  {item.id} · {item.line}
                </p>
                <p className="text-sm text-muted-foreground">{item.meta}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-cp-primary/10 px-3 py-1 text-xs font-semibold text-cp-primary">
                  {item.status}
                </span>
                <button type="button" className="rounded-lg bg-cp-primary px-3 py-1.5 text-xs font-semibold text-white">
                  Review
                </button>
              </div>
            </li>
          ))}
        </ul>
      </DashboardSectionCard>
    </div>
  )
}
