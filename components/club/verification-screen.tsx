"use client";

import {
  BadgeCheck,
  CircleAlert,
  Clock,
  ShieldCheck,
  Upload,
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
  previewVerification,
  type PreviewVerificationItem,
} from "@/lib/preview/club";

const icon: Record<PreviewVerificationItem["status"], typeof BadgeCheck> = {
  Verified: BadgeCheck,
  "In review": Clock,
  "Action needed": CircleAlert,
};
const variant: Record<
  PreviewVerificationItem["status"],
  "success" | "neutral" | "warning"
> = { Verified: "success", "In review": "neutral", "Action needed": "warning" };

export function ClubVerificationScreen({ canUpload }: { canUpload: boolean }) {
  const done = previewVerification.filter(
    (item) => item.status === "Verified",
  ).length;
  const percent = Math.round((done / previewVerification.length) * 100);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club"
        title="Club Verification"
        description="Verified clubs are the only ones who can see player profiles. Completed checks are read-only; upload only when action is needed."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard
          label="Checks complete"
          value={`${done} / ${previewVerification.length}`}
          icon={ShieldCheck}
          note="Keep going"
          tone="primary"
        />
        <StatCard
          label="In review"
          value={
            previewVerification.filter((item) => item.status === "In review")
              .length
          }
          icon={Clock}
          note="Usually 2 working days"
          tone="muted"
        />
        <StatCard
          label="Action needed"
          value={
            previewVerification.filter(
              (item) => item.status === "Action needed",
            ).length
          }
          icon={CircleAlert}
          note="Upload evidence"
          tone="muted"
        />
        <StatCard
          label="Badge"
          value="Pending"
          icon={BadgeCheck}
          note="Awarded when all checks pass"
          tone="success"
        />
      </StatGrid>

      <SplitGrid>
        <Panel title="Checklist" flush>
          <ul className="divide-y divide-slate-200/80">
            {previewVerification.map((item) => {
              const Icon = icon[item.status];
              return (
                <li
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <div>
                      <p className="font-medium text-slate-900">{item.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={variant[item.status]}>{item.status}</Badge>
                    {canUpload && item.status === "Action needed" ? (
                      <Button
                        size="sm"
                        onClick={() => previewToast("Uploading evidence")}
                      >
                        <Upload data-icon="inline-start" aria-hidden /> Upload
                      </Button>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title="Verification progress">
          <p className="font-display text-3xl font-extrabold">{percent}%</p>
          <Progress value={percent} className="mt-3" />
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            The Clearing+ team reviews each item by hand. You will get an email
            when something changes.
          </p>
        </Panel>
      </SplitGrid>
    </div>
  );
}
