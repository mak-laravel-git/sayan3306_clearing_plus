import { AlertTriangle, ArrowRight, BadgeCheck, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { formatDate } from "@/components/portal-ui/format";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { CheckStatus, VerificationSummary } from "@/lib/registration/verification";

const STATUS_META: Record<CheckStatus, { label: string; variant: "success" | "warning" | "neutral"; icon: typeof CheckCircle2; tone: string }> = {
  verified: { label: "Verified", variant: "success", icon: CheckCircle2, tone: "bg-success/15 text-emerald-700" },
  pending: { label: "In review", variant: "neutral", icon: Clock, tone: "bg-slate-100 text-slate-600" },
  action_required: { label: "Action needed", variant: "warning", icon: AlertTriangle, tone: "bg-amber-500/15 text-amber-700" },
};

export function VerificationScreen({ summary }: { summary: VerificationSummary }) {
  const { checks, completed, total, percent, next, lastUpdate } = summary;
  const outstanding = total - completed;
  const allDone = outstanding === 0;
  const todo = checks.filter((check) => check.status !== "verified");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Verification"
        description="Identity and registration checks that keep every profile trustworthy for clubs."
      />

      <StatGrid>
        <StatCard label="Checks complete" value={`${completed} / ${total}`} icon={BadgeCheck} note={allDone ? "Everything is verified" : "Keep going to unlock full visibility"} tone="primary" />
        <StatCard label="Outstanding" value={outstanding} icon={AlertTriangle} note={outstanding === 0 ? "Nothing left to do" : "Still to finish"} tone="muted" />
        <StatCard label="Verified badge" value={allDone ? "Earned" : `${outstanding} to go`} icon={ShieldCheck} note="Shown on your club profile" tone="success" />
        <StatCard label="Last update" value={lastUpdate ? formatDate(lastUpdate.at) : "-"} icon={Clock} note={lastUpdate?.label ?? "No checks yet"} tone="muted" />
      </StatGrid>

      <SplitGrid>
        <Panel title="Verification checklist" description="Complete every step to get your verified badge.">
          <ol className="flex flex-col">
            {checks.map((check, index) => {
              const meta = STATUS_META[check.status];
              const Icon = meta.icon;

              return (
                <li key={check.key} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < checks.length - 1 ? <span aria-hidden className="absolute top-10 bottom-1 left-[18px] w-px bg-slate-200" /> : null}
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${meta.tone}`}>
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-3">
                    <div className="max-w-md">
                      <p className="text-sm font-semibold text-foreground">{check.label}</p>
                      <p className="text-sm leading-6 text-muted-foreground">{check.description}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {check.note}
                        {check.at ? ` · ${formatDate(check.at)}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={meta.variant}>{meta.label}</Badge>
                      {check.status === "action_required" ? (
                        <Button asChild size="sm">
                          <Link href={check.href}>{check.cta}</Link>
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Panel>

        <Panel title="Your progress" className="self-start xl:sticky xl:top-24">
          <p className="font-display text-3xl font-extrabold">{percent}%</p>
          <Progress value={percent} className="mt-3" />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            {allDone
              ? "You are fully verified. Clubs can shortlist you."
              : next
                ? `Clubs can only shortlist verified players. Next up: ${next.label.toLowerCase()}.`
                : "Clubs can only shortlist verified players."}
          </p>

          <ul className="mt-4 grid grid-cols-3 gap-2 text-center">
            {(["verified", "pending", "action_required"] as const).map((key) => {
              const meta = STATUS_META[key];
              const Icon = meta.icon;

              return (
                <li key={key} className="rounded-2xl bg-muted/40 px-2 py-3 ring-1 ring-border">
                  <span className={`mx-auto flex size-8 items-center justify-center rounded-full ${meta.tone}`}>
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <p className="mt-2 text-lg leading-none font-bold">{checks.filter((check) => check.status === key).length}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{meta.label}</p>
                </li>
              );
            })}
          </ul>

          {todo.length > 0 ? (
            <div className="mt-5">
              <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">Still to do</p>
              <ul className="flex flex-col gap-1.5">
                {todo.map((check) => (
                  <li key={check.key}>
                    <Link href={check.href} className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm ring-1 ring-border transition hover:bg-muted/50">
                      <span className="truncate font-medium">{check.label}</span>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Panel>
      </SplitGrid>
    </div>
  );
}
