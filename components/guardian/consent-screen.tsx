import { Eye, Info, ShieldCheck, Users } from "lucide-react"

import { ConsentActions } from "@/components/guardian/consent-actions"
import { formatDate } from "@/components/portal-ui/format"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { RouteReady } from "@/components/transitions/route-ready"
import { Badge } from "@/components/ui/badge"
import type { GuardedPlayer } from "@/lib/account/api"

const COVERS = [
  "Your player's football profile is shown to verified clubs only while your consent stands.",
  "You can withdraw it at any time: the profile is hidden from clubs at once.",
  "The platform also checks the player's eligibility before anyone can view the profile.",
]

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "?"
}

export function ConsentScreen({ players }: { players: GuardedPlayer[] }) {
  return (
    <div className="space-y-6">
      <RouteReady />
      <PageHeader eyebrow="Guardian" title="Guardian Consent" description="Manage consent for linked players to share their football profiles with verified clubs." />

      <StatGrid>
        <StatCard label="Linked players" value={players.length} icon={Users} note="Young players who linked you" tone="muted" />
        <StatCard label="Consent given" value={players.filter((player) => player.consent_given).length} icon={ShieldCheck} note="You can withdraw any time" tone="success" />
        <StatCard label="Visible to clubs" value={players.filter((player) => player.visible).length} icon={Eye} note="Consent given and registration live" tone="primary" />
      </StatGrid>

      <Panel title="Linked players" description="Each decision is yours and applies to that player only.">
        {players.length ? (
          <ul className="grid gap-3">
            {players.map((player) => (
              <li key={player.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-4">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary" aria-hidden>
                    {initials(player.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{player.name}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">Linked {formatDate(player.linked_at)}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant={player.consent_given ? "success" : "warning"}>{player.consent_given ? "Consent given" : "Consent needed"}</Badge>
                      <Badge variant={player.visible ? "success" : "outline"}>{player.visible ? "Visible to clubs" : "Hidden from clubs"}</Badge>
                    </div>
                  </div>
                </div>
                <ConsentActions playerId={player.id} consentGiven={player.consent_given} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-muted/30 px-6 py-10 text-center">
            <Users className="size-6 text-muted-foreground" aria-hidden />
            <p className="font-medium">No players are linked yet</p>
            <p className="max-w-md text-sm text-muted-foreground">If a player has invited you, open the link in your invitation email to be linked.</p>
          </div>
        )}
      </Panel>

      <Panel title="What this consent covers">
        <ul className="grid gap-3">
          {COVERS.map((line) => (
            <li key={line} className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
              <Info className="mt-1 size-4 shrink-0 text-primary" aria-hidden />
              {line}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
