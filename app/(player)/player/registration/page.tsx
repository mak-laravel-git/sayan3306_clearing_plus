import { Badge as BadgeIcon, CalendarClock, ShieldCheck } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { registrationStatus } from "@/lib/preview/player"

const STATUS_LABEL: Record<typeof registrationStatus.membershipStatus, { label: string; variant: "success" | "warning" | "neutral" }> = {
  active: { label: "Active", variant: "success" },
  pending: { label: "Pending", variant: "warning" },
  expired: { label: "Expired", variant: "neutral" },
}

export default async function Page() {
  await requirePortal("player")

  const status = STATUS_LABEL[registrationStatus.membershipStatus]

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Registration & Renewal"
        description="Membership status, renewal date and history."
        actions={<PreviewBadge />}
      />

      <StatGrid className="sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Membership status" value={status.label} icon={ShieldCheck} tone="success" />
        <StatCard label="Membership tier" value={registrationStatus.membershipTier} icon={BadgeIcon} tone="muted" />
        <StatCard label="Renewal date" value={registrationStatus.renewalDate} icon={CalendarClock} tone="primary" note={`Member since ${registrationStatus.memberSince}`} />
      </StatGrid>

      <Panel title="Registration history" flush>
        <ul className="divide-y divide-slate-100">
          {registrationStatus.history.map((entry) => (
            <li key={entry.label} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <div>
                <p className="text-sm font-semibold text-foreground">{entry.label}</p>
                <p className="text-sm text-muted-foreground">{entry.date}</p>
              </div>
              <Badge variant={entry.status === "complete" ? "success" : "warning"}>
                {entry.status === "complete" ? "Complete" : "Pending"}
              </Badge>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
