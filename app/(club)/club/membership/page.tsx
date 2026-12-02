import { Award, FileCheck2, Gift, Landmark } from "lucide-react"

import { TermsBanner } from "@/components/club/terms-banner"
import { formatDate } from "@/components/portal-ui/format"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { RouteReady } from "@/components/transitions/route-ready"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { requirePermission } from "@/lib/auth/dal"
import { getOwnClub } from "@/lib/clubs/club"
import { formatMoney } from "@/lib/clubs/types"

export default async function ClubLicencePage() {
  await requirePermission("club.terms.accept", "club")
  const club = await getOwnClub()

  return (
    <div className="space-y-6">
      <RouteReady />
      <PageHeader title="Club Licence" description={`${club.name} · ${club.league} · ${club.country}`} />
      <TermsBanner version={club.terms.needs_acceptance ? club.terms.current_version : null} canAccept />

      <StatGrid>
        <StatCard label="Club status" value={club.status === "active" ? "Active" : "Pending"} icon={Award} note={club.founding_member ? "Founding Club" : "Standard licence"} />
        <StatCard label="Annual league fee" value={formatMoney(club.league_fee_minor ?? null)} icon={Landmark} />
        <StatCard label="Founding credits" value={club.credits.length} icon={Gift} />
        <StatCard label="Club Terms" value={club.terms.accepted_version ?? "Pending"} icon={FileCheck2} note={club.terms.accepted_at ? `Accepted ${formatDate(club.terms.accepted_at)}` : undefined} />
      </StatGrid>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Founding Club credits">
          {club.credits.length ? (
            <ul className="divide-y">
              {club.credits.map((credit) => (
                  <li className="flex flex-wrap items-start justify-between gap-2 py-3 first:pt-0 last:pb-0" key={credit.type}>
                    <div>
                      <p className="font-medium">{credit.label}</p>
                      {credit.expires_at ? <p className="mt-1 text-sm text-muted-foreground">Expiry {formatDate(credit.expires_at)}</p> : null}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="tabular-nums">{formatMoney(credit.amount_minor, credit.currency)}</span>
                      <Badge variant="outline" className="capitalize">{credit.status}</Badge>
                    </div>
                  </li>
              ))}
            </ul>
          ) : <p className="text-sm text-muted-foreground">Your club has no Founding Club credits.</p>}
        </Panel>
        <Panel title="Club Terms" description="Clubs contact players through the Player Placement Manager. Direct approaches breach the Club Terms.">
          {club.terms.current_version ? (
            <Button asChild variant="outline"><Link href="/club/terms">Read Club Terms</Link></Button>
          ) : <p className="text-sm text-muted-foreground">Club Terms are awaiting publication.</p>}
        </Panel>
      </div>
    </div>
  )
}
