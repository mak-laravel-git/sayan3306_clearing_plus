import { Eye, ShieldAlert, ShieldCheck, Users } from "lucide-react"

import { GuardianSetup } from "@/components/guardian/guardian-setup"
import { Panel } from "@/components/portal-ui/panel"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { RouteReady } from "@/components/transitions/route-ready"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getGuardedPlayers, getGuardianDocuments, getGuardianSetup } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function GuardianDashboardPage() {
  const user = await requirePortal("guardian")
  const [players, setup] = await Promise.all([getGuardedPlayers(), getGuardianSetup()])
  const firstName = user.name.trim().split(/\s+/)[0] || user.name

  return (
    <div className="space-y-6">
      <RouteReady />
      <WelcomeBanner
        eyebrow="Guardian workspace"
        title={`Hello, ${firstName}`}
        description={
          setup.verified
            ? "You are verified. Follow your young player's registration and manage your consent."
            : "Finish your verification so your consent can count."
        }
        actions={<Button asChild variant="pill-light" size="pill"><Link href="/guardian/consent">Manage consent</Link></Button>}
      />

      {setup.verified ? null : <GuardianSetup setup={setup} documents={await getGuardianDocuments()} />}

      <StatGrid>
        <StatCard label="Linked players" value={players.length} icon={Users} />
        <StatCard label="Consent given" value={players.filter((player) => player.consent_given).length} icon={ShieldCheck} />
        <StatCard label="Visible to clubs" value={players.filter((player) => player.visible).length} icon={Eye} />
      </StatGrid>

      <Panel title="Linked players" description="Consent and visibility for each young player you look after.">
        {players.length ? (
          <ul className="grid gap-3">
            {players.map((player) => (
              <li className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4" key={player.id}>
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary" aria-hidden>
                    {player.name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")}
                  </span>
                  <p className="truncate font-semibold">{player.name}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant={player.consent_given ? "success" : "warning"}>{player.consent_given ? "Consent given" : "Consent needed"}</Badge>
                  <Badge variant={player.visible ? "success" : "outline"}>{player.visible ? "Visible to clubs" : "Hidden from clubs"}</Badge>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-muted/30 px-6 py-8 text-center">
            <Users className="size-6 text-muted-foreground" aria-hidden />
            <p className="font-medium">No players are linked yet</p>
            <p className="max-w-md text-sm text-muted-foreground">If a player has invited you, open the link in your invitation email.</p>
          </div>
        )}
      </Panel>
      <Link href="/guardian/safeguarding" className="flex items-center gap-4 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-900 transition hover:bg-red-100">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-red-700">
          <ShieldAlert className="size-5" aria-hidden />
        </span>
        <div className="text-sm">
          <p className="font-semibold">Need to raise a concern?</p>
          <p className="text-red-800">Report a safeguarding concern. It goes privately to the Clearing+ safeguarding team.</p>
        </div>
      </Link>
    </div>
  )
}
