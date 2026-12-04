import type { Route } from "next"
import { Handshake, Search, Users } from "lucide-react"

import { ClubOverview } from "@/components/club/club-overview"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid, SplitGrid } from "@/components/portal-ui/stat-grid"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { hasPermission, requirePermission } from "@/lib/auth/dal"
import { getOwnClub } from "@/lib/clubs/club"
import { claimsByStage, previewClaims } from "@/lib/preview/club"
import { clubPlayerLabel, claimRevealsName } from "@/lib/clubs/player-label"

export default async function ClubDashboardPage() {
  const user = await requirePermission("club.view", "club")
  const [club] = await Promise.all([getOwnClub()])
  const firstName = user.name.split(" ")[0] ?? user.name

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club · Overview"
        title={`Welcome, ${firstName}`}
        description="Search consented players and submit Claims through your Player Placement Manager."
        actions={
          <>
            <Button asChild variant="outline">
              <Link href={"/club/claims" as Route}>
                <Handshake data-icon="inline-start" aria-hidden />
                My Claims
              </Link>
            </Button>
            <Button asChild>
              <Link href={"/club/search" as Route}>
                <Search data-icon="inline-start" aria-hidden />
                Find players
              </Link>
            </Button>
          </>
        }
      />

      <ClubOverview club={club} canAcceptTerms={hasPermission(user, "club.terms.accept")} />

      <StatGrid>
        <StatCard label="Active Claims" value="3" icon={Handshake} note="1 awaiting PPM review" />
        <StatCard label="Shortlisted players" value="3" icon={Users} note="▲ 2 this week" />
        <StatCard label="Trials scheduled" value="1" icon={Search} note="Next: 19 Mar 2026" tone="muted" />
      </StatGrid>

      <SplitGrid>
        <Panel
          title="Recent Claims"
          action={
            <Link href={"/club/claims" as Route} className="text-sm font-medium text-primary hover:underline">
              View all
            </Link>
          }
        >
          <ul className="space-y-3 text-sm">
            {previewClaims.slice(0, 3).map((claim) => (
              <li key={claim.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="font-medium">{clubPlayerLabel(claim.player, claimRevealsName(claim.stage))}</p>
                  <p className="text-xs text-muted-foreground">
                    {claim.id} · {claim.updated}
                  </p>
                </div>
                <Badge variant="soft">{claim.stage}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Claims by stage">
          <ul className="space-y-2 text-sm">
            {claimsByStage.map((row) => (
              <li key={row.stage} className="flex justify-between rounded-lg bg-muted/60 px-3 py-2">
                <span>{row.stage}</span>
                <span className="font-semibold">{row.count}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>
    </div>
  )
}
