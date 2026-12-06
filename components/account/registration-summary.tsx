import { ArrowRight, Clock, ShieldCheck } from "lucide-react";

import { STEP_LABEL } from "@/components/player/setup-hub";
import { formatDate } from "@/components/portal-ui/format";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { RegistrationView, StepKey } from "@/lib/registration/api";

type Tone = "success" | "warning" | "destructive" | "soft" | "neutral";

export const registrationTone = (registration: RegistrationView): Tone => {
  if (registration.live) return "success";
  switch (registration.status) {
    case "approved":
      return "success";
    case "submitted":
      return "soft";
    case "changes_requested":
      return "warning";
    case "rejected":
    case "expired":
      return "destructive";
    default:
      return "neutral";
  }
};

export function stepProgress(registration: RegistrationView) {
  const keys = (Object.keys(STEP_LABEL) as StepKey[]).filter((key) => registration.steps[key].applies);
  const done = keys.filter((key) => registration.steps[key].done);
  return { keys, done: done.length, percent: keys.length ? Math.round((done.length / keys.length) * 100) : 0 };
}

/** Where the player's registration stands, and the one thing to do next. */
export function RegistrationSummary({ registration }: { registration: RegistrationView }) {
  const { keys, done, percent } = stepProgress(registration);
  const next = registration.next_step;
  const showSteps = registration.editable;

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-semibold">Player registration</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {registration.live ? "Your profile is live to clubs." : registration.status === "submitted" ? "With the team for review." : "Finish every step to submit."}
          </p>
        </div>
        <Badge variant={registrationTone(registration)}>
          {registration.live ? <ShieldCheck data-icon="inline-start" aria-hidden /> : null}
          {registration.live ? "Verified player" : registration.status_label}
        </Badge>
      </div>

      {showSteps ? (
        <>
          <div className="mt-4 flex items-baseline justify-between text-sm">
            <span className="font-medium">
              {done} of {keys.length} steps
            </span>
            <span className="text-muted-foreground">{percent}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Registration progress">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
          </div>
          {next ? <p className="mt-3 text-sm text-muted-foreground">Next: {STEP_LABEL[next]}</p> : null}
        </>
      ) : null}

      {registration.status === "changes_requested" && registration.decision_reason ? (
        <p className="mt-3 rounded-lg bg-amber-500/10 p-3 text-sm text-amber-800">{registration.decision_reason}</p>
      ) : null}

      <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
        {registration.submitted_at ? (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Submitted</dt>
            <dd className="font-medium">{formatDate(registration.submitted_at)}</dd>
          </div>
        ) : null}
        {registration.expires_at ? (
          <div className="flex justify-between gap-3">
            <dt className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="size-3.5" aria-hidden /> Valid until
            </dt>
            <dd className="font-medium">{formatDate(registration.expires_at)}</dd>
          </div>
        ) : null}
        {registration.fee ? (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Registration fee</dt>
            <dd className="font-medium">
              {registration.fee.amount}
              {registration.payment?.status === "paid" ? " · paid" : registration.payment?.status === "refunded" ? " · refunded" : ""}
            </dd>
          </div>
        ) : null}
        {registration.is_minor ? (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Guardian</dt>
            <dd className="font-medium">{registration.steps.guardian.done ? "Invited" : "Needed"}</dd>
          </div>
        ) : null}
      </dl>

      <Button asChild size="sm" className="mt-4 w-full" variant={registration.editable ? "default" : "outline"}>
        <Link href="/player/registration">
          {registration.editable ? (done === 0 ? "Start registration" : "Continue registration") : "View registration"}
          <ArrowRight data-icon="inline-end" aria-hidden />
        </Link>
      </Button>
    </section>
  );
}
