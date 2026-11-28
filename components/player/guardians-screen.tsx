"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { inviteGuardianAction, removeGuardianAction, resendGuardianAction } from "@/app/(player)/player/guardians/actions";
import { PageShell } from "@/components/portal/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { GuardiansOverview } from "@/lib/account/api";

type Result = { ok: boolean; message: string };

export function GuardiansScreen({ overview }: { overview: GuardiansOverview }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [email, setEmail] = useState("");

  function run(work: () => Promise<Result>, after?: () => void) {
    startTransition(async () => {
      const result = await work();
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(result.message);
      after?.();
      router.refresh();
    });
  }

  return (
    <PageShell
      title="Your guardian"
      intro={
        overview.is_minor
          ? "You are under 18, so a parent or guardian must agree before clubs can see your profile. Invite them by email; their link works for 48 hours."
          : "You are 18 or over, so you do not need a guardian. You can still link one."
      }
    >
      <div className="rounded-lg border p-4 text-sm">
        Profile visible to clubs:{" "}
        <Badge variant={overview.visible ? "default" : "secondary"}>{overview.visible ? "Yes" : "No"}</Badge>
        {!overview.visible && overview.is_minor ? <span className="ml-2 text-muted-foreground">Waiting for a guardian&apos;s consent.</span> : null}
      </div>

      <form
        className="flex flex-col gap-2 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          run(() => inviteGuardianAction(email), () => setEmail(""));
        }}
      >
        <Input type="email" required placeholder="guardian@example.com" value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Guardian email" />
        <Button type="submit" disabled={pending || email.trim() === ""}>
          Send invitation
        </Button>
      </form>

      <ul className="divide-y rounded-lg border">
        {overview.guardians.length === 0 ? <li className="p-4 text-sm text-muted-foreground">No guardian yet.</li> : null}
        {overview.guardians.map((guardian) => (
          <li key={guardian.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
            <div>
              <p className="font-medium">{guardian.email}</p>
              <p className="text-muted-foreground">
                {guardian.status === "accepted"
                  ? guardian.consent_given
                    ? "Consent given"
                    : "Linked, consent withdrawn"
                  : guardian.status === "invited"
                    ? `Waiting for them until ${new Date(guardian.expires_at ?? "").toLocaleString()}`
                    : guardian.status}
              </p>
            </div>
            <div className="flex gap-2">
              {guardian.status === "invited" || guardian.status === "expired" ? (
                <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => resendGuardianAction(guardian.id))}>
                  Send again
                </Button>
              ) : null}
              <Button size="sm" variant="ghost" disabled={pending} onClick={() => run(() => removeGuardianAction(guardian.id))}>
                Remove
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
