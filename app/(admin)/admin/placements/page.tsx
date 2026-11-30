import { Trophy } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { placementsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Football Placements" description="Completed football placements across member clubs." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Placements (12 months)" value="41" icon={Trophy} />
        <StatCard label="This quarter" value={placementsSample.length} note="▲ 2" tone="success" />
        <StatCard label="Placement fees" value="£5,500" tone="muted" />
        <StatCard label="Avg. time to placement" value="18d" tone="muted" />
      </StatGrid>

      <Panel title="Recent placements" flush>
        <DataTable
          rows={placementsSample}
          rowKey={(row) => row.player}
          columns={[
            { key: "player", header: "Player", cell: (row) => <span className="font-medium">{row.player}</span> },
            { key: "club", header: "Club", cell: (row) => row.club },
            { key: "position", header: "Position", cell: (row) => row.position },
            { key: "date", header: "Date", cell: (row) => row.date },
            { key: "fee", header: "Fee", align: "right", cell: (row) => row.fee },
          ]}
        />
      </Panel>
    </div>
  )
}
