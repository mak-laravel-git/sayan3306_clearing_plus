import { Eye, ShieldCheck, Users } from "lucide-react"

import { Panel } from "@/components/portal-ui/panel"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { RouteReady } from "@/components/transitions/route-ready"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getGuardedPlayers } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function GuardianDashboardPage() {
  const user = await requirePortal("guardian")
  const players = await getGuardedPlayers()
  const firstName = user.name.trim().split(/\s+/)[0] || user.name

  return (
    <div className="space-y-6">
      <RouteReady />
      <WelcomeBanner
        eyebrow="Guardian workspace"
        title={`Hello, ${firstName}`}
        description="Review consent and football profile visibility for your linked players."
        actions={<Button asChild variant="pill-light" size="pill"><Link href="/guardian/consent">Manage consent</Link></Button>}
      />
      <StatGrid>
        <StatCard label="Linked players" value={players.length} icon={Users} />
        <StatCard label="Consent given" value={players.filter((player) => player.consent_given).length} icon={ShieldCheck} />
        <StatCard label="Visible to clubs" value={players.filter((player) => player.visible).length} icon={Eye} />
      </StatGrid>
      <Panel title="Linked players">
        {players.length ? (
          <ul className="divide-y">
            {players.map((player) => (
              <li className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0" key={player.id}>
                <p className="font-medium">{player.name}</p>
                <Badge variant={player.consent_given ? "success" : "warning"}>{player.consent_given ? "Consent given" : "Consent needed"}</Badge>
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted-foreground">No players are linked to your account. If a player has invited you, open the link in your invitation email.</p>}
      </Panel>
      <Panel title="Need to raise a concern?">
        <Link href="/guardian/safeguarding" className="font-medium text-primary hover:underline">Report a safeguarding concern</Link>
      </Panel>
    </div>
  )
}
