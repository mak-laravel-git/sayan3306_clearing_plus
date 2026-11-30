import { BadgeCheck } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { foundingClubsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")
  const confirmed = foundingClubsSample.filter((row) => row.status === "Confirmed").length

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Founding Club Settings"
        description="Deadlines and founding benefits for early-adopter clubs."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Founding clubs" value={foundingClubsSample.length} icon={BadgeCheck} />
        <StatCard label="Confirmed" value={confirmed} tone="success" />
        <StatCard label="Pending" value={foundingClubsSample.length - confirmed} tone="muted" />
        <StatCard label="Next deadline" value="31 Dec 2026" tone="muted" />
      </StatGrid>

      <Panel title="Founding club tiers" flush>
        <DataTable
          rows={foundingClubsSample}
          rowKey={(row) => row.club}
          columns={[
            { key: "club", header: "Club", cell: (row) => <span className="font-medium">{row.club}</span> },
            { key: "tier", header: "Tier", cell: (row) => row.tier },
            { key: "benefit", header: "Benefit", cell: (row) => row.benefit },
            { key: "deadline", header: "Deadline", cell: (row) => row.deadline },
            {
              key: "status",
              header: "Status",
              cell: (row) => <Badge variant={row.status === "Confirmed" ? "success" : "warning"}>{row.status}</Badge>,
            },
          ]}
        />
      </Panel>
    </div>
  )
}
