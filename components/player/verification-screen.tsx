"use client";

import {
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";

import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  verificationStatus,
  type VerificationStep,
} from "@/lib/preview/player";

const STATUS_META: Record<
  VerificationStep["status"],
  {
    label: string;
    variant: "success" | "warning" | "neutral";
    icon: typeof CheckCircle2;
    tone: string;
  }
> = {
  verified: {
    label: "Verified",
    variant: "success",
    icon: CheckCircle2,
    tone: "bg-success/15 text-emerald-700",
  },
  pending: {
    label: "In review",
    variant: "neutral",
    icon: Clock,
    tone: "bg-slate-100 text-slate-600",
  },
  action_required: {
    label: "Action needed",
    variant: "warning",
    icon: AlertTriangle,
    tone: "bg-amber-500/15 text-amber-700",
  },
};

export function VerificationScreen() {
  const { completed, total, steps } = verificationStatus;
  const percent = Math.round((completed / total) * 100);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Verification"
        description="Identity and academy history checks that keep every profile trustworthy for clubs."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard
          label="Checks complete"
          value={`${completed} / ${total}`}
          icon={BadgeCheck}
          note="Keep going to unlock full visibility"
          tone="primary"
        />
        <StatCard
          label="Outstanding"
          value={total - completed}
          icon={AlertTriangle}
          note="Needs your action"
          tone="muted"
        />
        <StatCard
          label="Verified badge"
          value={completed === total ? "Earned" : "Almost"}
          icon={ShieldCheck}
          note="Shown on your club profile"
          tone="success"
        />
        <StatCard
          label="Last check"
          value="2 days"
          icon={Clock}
          note="Academy history"
          tone="muted"
        />
      </StatGrid>

      <SplitGrid>
        <Panel
          title="Verification checklist"
          description="Complete every step to get your verified badge."
        >
          <ol className="flex flex-col">
            {steps.map((step, index) => {
              const meta = STATUS_META[step.status];
              const Icon = meta.icon;
              return (
                <li
                  key={step.label}
                  className="relative flex gap-4 pb-6 last:pb-0"
                >
                  {index < steps.length - 1 ? (
                    <span
                      aria-hidden
                      className="absolute top-9 bottom-0 left-4.5 w-px bg-slate-200"
                    />
                  ) : null}
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full ${meta.tone}`}
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="flex flex-1 flex-wrap items-start justify-between gap-3">
                    <div className="max-w-md">
                      <p className="text-sm font-semibold text-foreground">
                        {step.label}
                      </p>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {step.description}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {step.updatedAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={meta.variant}>{meta.label}</Badge>
                      {step.status === "action_required" ? (
                        <Button
                          size="sm"
                          onClick={() => previewToast("Uploading a document")}
                        >
                          Upload
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Panel>

        <Panel title="Your progress">
          <p className="font-display text-3xl font-extrabold">{percent}%</p>
          <Progress value={percent} className="mt-3" />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Clubs can only shortlist verified players. Your guardian release
            letter is the last step.
          </p>
          <Button
            className="mt-4 w-full"
            variant="outline"
            onClick={() => previewToast("Asking your PPM for help")}
          >
            Ask my PPM for help
          </Button>
        </Panel>
      </SplitGrid>
    </div>
  );
}
