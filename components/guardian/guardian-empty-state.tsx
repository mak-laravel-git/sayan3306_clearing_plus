import type { LucideIcon } from "lucide-react";
import { Inbox, ShieldCheck } from "lucide-react";

import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { RouteReady } from "@/components/transitions/route-ready";
import { Badge } from "@/components/ui/badge";
import type { GuardedPlayer } from "@/lib/account/api";

function initials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?"
  );
}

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
  icon: Icon = Inbox,
}: {
  title: string;
  description: string;
  /** What the guardian sees today. */
  empty: string;
  /** What appears here once there is something. */
  will: string;
  players: GuardedPlayer[];
  icon?: LucideIcon;
}) {
  return (
    <div className="flex flex-col gap-6">
      <RouteReady />
      <PageHeader eyebrow="Guardian" title={title} description={description} />

      <Panel>
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-muted/30 px-6 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="size-6" aria-hidden />
          </span>
          <h2 className="text-base font-semibold">{empty}</h2>
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">
            {will}
          </p>
        </div>
      </Panel>

      <Panel
        title="Players this covers"
        description="Everything here is about the young players linked to your account."
      >
        {players.length ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {players.map((player) => (
              <li
                key={player.id}
                className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary"
                    aria-hidden
                  >
                    {initials(player.name)}
                  </span>
                  <span className="truncate font-medium">{player.name}</span>
                </div>
                <Badge variant="outline">Nothing yet</Badge>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-dashed bg-muted/30 p-4 text-sm text-muted-foreground">
            <ShieldCheck className="size-4 shrink-0" aria-hidden />
            No player is linked to your account yet. Open the link in a
            player&apos;s invitation email to be linked.
          </div>
        )}
      </Panel>
    </div>
  );
}
