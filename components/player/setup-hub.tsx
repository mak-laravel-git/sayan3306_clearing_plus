import { ArrowRight, CheckCircle2, CircleDashed, Lock } from "lucide-react";

import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { RegistrationView, StepKey } from "@/lib/registration/api";

export const STEP_LABEL: Record<StepKey, string> = {
  profile: "Football profile",
  club: "Releasing club and fee",
  documents: "Photo ID and release letter",
  photo: "Head-and-shoulders photo",
  guardian: "Guardian invitation",
  payment: "Pay and submit",
};

const LOCKED = ["My football profile", "Video uploads", "My Claims", "PPM messages", "Job+ careers"];

/** What a player sees until the registration is approved: where they are, what is next, what is waiting. */
export function SetupHub({ firstName, registration }: { firstName: string; registration: RegistrationView }) {
  const keys = (Object.keys(STEP_LABEL) as StepKey[]).filter((key) => registration.steps[key].applies);
  const done = keys.filter((key) => registration.steps[key].done).length;
  const percent = Math.round((done / keys.length) * 100);
  const waiting = registration.status === "submitted" || registration.status === "rejected";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player · Getting started"
        title={`Welcome, ${firstName}`}
        description={
          waiting
            ? "Your registration is with our team. We will email you when there is a decision."
            : "Finish your registration to unlock the rest of your dashboard. You can stop and come back any time, we keep your place."
        }
        actions={<Badge variant="warning">{registration.status_label}</Badge>}
      />

      <Panel title={`Registration ${percent}% complete`} description={`${done} of ${keys.length} steps done`}>
        <Progress value={percent} />
        <ul className="mt-5 divide-y">
          {keys.map((key) => (
            <li key={key} className="flex items-center gap-3 py-3 text-sm">
              {registration.steps[key].done ? <CheckCircle2 className="size-4 text-emerald-600" aria-hidden /> : <CircleDashed className="size-4 text-muted-foreground" aria-hidden />}
              <span className={registration.steps[key].done ? "text-muted-foreground" : "font-medium"}>{STEP_LABEL[key]}</span>
              {registration.next_step === key ? <Badge className="ml-auto">Next</Badge> : null}
            </li>
          ))}
        </ul>
        <Button asChild className="mt-4 w-fit">
          <Link href="/player/registration">
            {waiting ? "View my registration" : registration.status === "draft" && done === 0 ? "Start my registration" : "Continue my registration"}
            <ArrowRight data-icon="inline-end" aria-hidden />
          </Link>
        </Button>
      </Panel>

      <Panel title="Opens after approval" description="These stay locked until our team approves your registration.">
        <ul className="grid gap-2 sm:grid-cols-2">
          {LOCKED.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="size-3.5" aria-hidden /> {item}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
