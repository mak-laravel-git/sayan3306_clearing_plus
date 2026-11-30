import { Users } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { registrationsSample } from "@/lib/preview/admin"

const tone = { Verified: "success", Pending: "soft", Flagged: "destructive" } as const

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Player Registrations" description="Registration and verification pipeline." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="In pipeline" value={registrationsSample.length} icon={Users} />
        <StatCard label="Verified (MTD)" value="18" tone="success" />
        <StatCard label="Awaiting guardian consent" value="3" tone="muted" />
        <StatCard label="Flagged documents" value="1" tone="muted" />
      </StatGrid>

      <Panel title="Pipeline" flush>
        <DataTable
          rows={registrationsSample}
          rowKey={(row) => row.player}
          columns={[
            { key: "player", header: "Player", cell: (row) => <span className="font-medium">{row.player}</span> },
            { key: "guardian", header: "Guardian", cell: (row) => row.guardian },
            { key: "stage", header: "Stage", cell: (row) => row.stage },
            { key: "submitted", header: "Submitted", cell: (row) => row.submitted },
            { key: "status", header: "Status", cell: (row) => <Badge variant={tone[row.status]}>{row.status}</Badge> },
          ]}
        />
      </Panel>
    </div>
  )
}
