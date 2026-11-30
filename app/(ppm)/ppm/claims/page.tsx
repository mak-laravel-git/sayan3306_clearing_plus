import type { Route } from "next"

import { ClaimsList } from "@/components/ppm/claims-list"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { requirePortal } from "@/lib/auth/dal"

const queue = [
  {
    id: "CLM-2051",
    player: "Jordan Ellis",
    club: "Ashford Rovers FC",
    meta: "Trial invitation · 10 Mar 2026 · Sarah Okafor",
    status: "PPM Review",
  },
  {
    id: "CLM-2045",
    player: "Noah Fischer",
    club: "SV Rheinau",
    meta: "Contract offer · 11 Mar 2026 · Unassigned",
    status: "Submitted",
  },
  {
    id: "CLM-2042",
    player: "Rhys Morgan",
    club: "Harbour Town FC",
    meta: "Trial invitation · 12 Mar 2026 · Unassigned",
    status: "Submitted",
  },
]

export default async function PpmClaimsPage() {
  await requirePortal("ppm")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="PPM · Claim Review Queue"
        title="Claim Review Queue"
        description="Credibility checks before players are contacted. Assign, review, then move to discussion or decline."
        actions={
          <Button asChild variant="outline">
            <Link href={"/ppm/assigned" as Route}>My assigned Claims</Link>
          </Button>
        }
      />

      <Panel title="Needs review">
        <ClaimsList items={queue} />
      </Panel>
    </div>
  )
}
