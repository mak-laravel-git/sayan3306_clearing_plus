import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { Badge } from "@/components/ui/badge"
import type { GuardedPlayer } from "@/lib/account/api"

/**
 * A guardian page whose feature has no data yet (Claims, PPM conversations, Job+). It shows the true state,
 * nothing invented: who is linked and that nothing has happened yet. It fills in as the feature starts.
 */
export function GuardianEmptyState({
  title,
  description,
  empty,
  will,
  players,
}: {
  title: string
  description: string
  /** What the guardian sees today. */
  empty: string
  /** What appears here once there is something. */
  will: string
  players: GuardedPlayer[]
}) {
  return (
    <div className="flex flex-col gap-6">
      <RouteReady />
      <PageHeader eyebrow="Guardian" title={title} description={description} />
      <Panel title={empty} description={will}>
        {players.length ? (
          <ul className="divide-y">
            {players.map((player) => (
              <li key={player.id} className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0">
                <span className="font-medium">{player.name}</span>
                <Badge variant="outline">Nothing yet</Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No player is linked to your account yet.</p>
        )}
      </Panel>
    </div>
  )
}
