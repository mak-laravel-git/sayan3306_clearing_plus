import { Handshake } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { claimsSample } from "@/lib/preview/admin"

const tone = { Open: "soft", Review: "warning", Closed: "success" } as const

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Claims Management"
        description="Platform-wide claim oversight across clubs and players."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Open claims" value="128" note="▲ 4 this week" icon={Handshake} />
        <StatCard label="Awaiting PPM review" value="17" note="-2 vs last week" tone="muted" />
        <StatCard label="Approved (MTD)" value="34" note="▲ 6" tone="success" />
        <StatCard label="Avg. time to placement" value="18d" note="▼ 2d" tone="muted" />
      </StatGrid>

      <Panel title="Recent claims" flush>
        <DataTable
          rows={claimsSample}
          rowKey={(row) => row.id}
          columns={[
            { key: "id", header: "Claim", cell: (row) => <span className="font-medium">{row.id}</span> },
            { key: "player", header: "Player", cell: (row) => row.player },
            { key: "club", header: "Club", cell: (row) => row.club },
            { key: "stage", header: "Stage", cell: (row) => row.stage },
            { key: "opened", header: "Opened", cell: (row) => row.opened },
            {
              key: "status",
              header: "Status",
              cell: (row) => <Badge variant={tone[row.status]}>{row.status}</Badge>,
            },
          ]}
        />
      </Panel>
    </div>
  )
}
