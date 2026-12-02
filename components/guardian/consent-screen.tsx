import { ConsentActions } from "@/components/guardian/consent-actions"
import { formatDate } from "@/components/portal-ui/format"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { Badge } from "@/components/ui/badge"
import type { GuardedPlayer } from "@/lib/account/api"

export function ConsentScreen({ players }: { players: GuardedPlayer[] }) {
  return (
    <div className="space-y-6">
      <RouteReady />
      <PageHeader title="Guardian Consent" description="Manage consent for linked players to share their football profiles with verified clubs." />
      <Panel title="Linked players">
        {players.length ? (
          <ul className="divide-y">
            {players.map((player) => (
              <li key={player.id} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="font-medium">{player.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Linked {formatDate(player.linked_at)}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge variant={player.consent_given ? "success" : "warning"}>{player.consent_given ? "Consent given" : "Consent needed"}</Badge>
                    <Badge variant="outline">{player.visible ? "Visible to clubs" : "Hidden from clubs"}</Badge>
                  </div>
                </div>
                <ConsentActions playerId={player.id} consentGiven={player.consent_given} />
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-muted-foreground">No players are linked to your account. If a player has invited you, open the link in your invitation email.</p>}
      </Panel>
      <Panel title="What this consent covers">
        <p className="max-w-prose text-sm leading-6 text-muted-foreground">
          Your decision covers the player’s football profile on Clearing+. The platform also checks the player’s eligibility and who can view the profile.
        </p>
      </Panel>
    </div>
  )
}
