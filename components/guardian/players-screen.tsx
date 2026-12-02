"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import { grantConsentAction, withdrawConsentAction } from "@/app/(guardian)/guardian/actions";
import { PageShell } from "@/components/portal/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { GuardedPlayer } from "@/lib/account/api";

export function GuardianPlayersScreen({ name, players }: { name: string; players: GuardedPlayer[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function run(work: () => Promise<{ ok: boolean; message: string }>) {
    startTransition(async () => {
      const result = await work();
      if (result.ok) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <PageShell
      title={`Welcome, ${name}`}
      intro="You see only the young players who linked you as their guardian. You can take your consent back at any time: the profile is hidden from clubs at once."
    >
      <ul className="divide-y rounded-lg border">
        {players.length === 0 ? <li className="p-4 text-sm text-muted-foreground">No player is linked to you yet.</li> : null}
        {players.map((player) => (
          <li key={player.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
            <div>
              <p className="font-medium">{player.name}</p>
              <p className="text-muted-foreground">
                Consent: <Badge variant={player.consent_given ? "default" : "secondary"}>{player.consent_given ? "Given" : "Withdrawn"}</Badge> · Profile shown to clubs:{" "}
                {player.visible ? "yes" : "no"}
              </p>
            </div>
            {player.consent_given ? (
              <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => withdrawConsentAction(player.id))}>
                Withdraw consent
              </Button>
            ) : (
              <Button size="sm" disabled={pending} onClick={() => run(() => grantConsentAction(player.id))}>
                Give consent again
              </Button>
            )}
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
