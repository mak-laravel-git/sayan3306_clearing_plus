import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { requirePortal } from "@/lib/auth/dal"
import { myClaims } from "@/lib/preview/player"
import type { ClaimStage } from "@/lib/preview/player"

const STAGE_BADGE: Record<ClaimStage, "soft" | "warning" | "success" | "neutral"> = {
  Submitted: "neutral",
  "PPM Review": "warning",
  Approved: "success",
  Discussion: "soft",
  Trial: "soft",
  Placement: "success",
}

export default async function PlayerClaimsPage() {
  await requirePortal("player")

  const active = myClaims.filter((c) => c.stage !== "Placement").length
  const placements = myClaims.filter((c) => c.stage === "Placement").length

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="My Claims"
        description="Every club interest is mediated by your PPM. You decide with them — clubs never message you directly by default."
        actions={
          <>
            <PreviewBadge />
            <Button size="sm">Message PPM</Button>
          </>
        }
      />

      <StatGrid className="sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total claims" value={myClaims.length} tone="muted" />
        <StatCard label="Active" value={active} tone="primary" />
        <StatCard label="Placements" value={placements} tone="success" />
      </StatGrid>

      <Panel title="Active and recent" flush>
        <ul className="divide-y divide-slate-100">
          {myClaims.map((claim) => (
            <li key={claim.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {claim.id} · {claim.club}
                </p>
                <p className="text-sm text-muted-foreground">
                  {claim.role} · Updated {claim.updatedAt}
                </p>
              </div>
              <Badge variant={STAGE_BADGE[claim.stage]}>{claim.stage}</Badge>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
