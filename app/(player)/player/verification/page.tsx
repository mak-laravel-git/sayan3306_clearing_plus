import { AlertTriangle, CheckCircle2, Clock } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { verificationStatus } from "@/lib/preview/player"
import type { VerificationStep } from "@/lib/preview/player"

const STATUS_META: Record<VerificationStep["status"], { label: string; variant: "success" | "warning" | "neutral"; icon: typeof CheckCircle2 }> = {
  verified: { label: "Verified", variant: "success", icon: CheckCircle2 },
  pending: { label: "In review", variant: "neutral", icon: Clock },
  action_required: { label: "Action needed", variant: "warning", icon: AlertTriangle },
}

export default async function Page() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Verification"
        description="Identity and academy history checks."
        actions={<PreviewBadge />}
      />

      <StatGrid className="sm:grid-cols-2 xl:grid-cols-2">
        <StatCard
          label="Checks complete"
          value={`${verificationStatus.completed} / ${verificationStatus.total}`}
          note="Keep going to unlock full visibility"
          tone="primary"
        />
        <StatCard
          label="Outstanding items"
          value={verificationStatus.total - verificationStatus.completed}
          note="Needs your action"
          tone="muted"
        />
      </StatGrid>

      <Panel title="Verification checklist" description="These checks keep every profile on the platform trustworthy for clubs.">
        <ul className="flex flex-col gap-4">
          {verificationStatus.steps.map((step) => {
            const meta = STATUS_META[step.status]
            const Icon = meta.icon
            return (
              <li key={step.label} className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <div className="flex gap-3">
                  <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{step.label}</p>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{step.updatedAt}</p>
                  </div>
                </div>
                <Badge variant={meta.variant}>{meta.label}</Badge>
              </li>
            )
          })}
        </ul>
      </Panel>
    </div>
  )
}
