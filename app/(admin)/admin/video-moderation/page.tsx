import { Video } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { videoModerationSample } from "@/lib/preview/admin"

const tone = { Approved: "success", Pending: "soft", Rejected: "destructive" } as const

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Video Moderation" description="Highlight videos awaiting review before publishing." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Pending review" value="7" icon={Video} />
        <StatCard label="Approved (MTD)" value="22" tone="success" />
        <StatCard label="Rejected (MTD)" value="3" tone="muted" />
        <StatCard label="Avg. review time" value="4h" tone="muted" />
      </StatGrid>

      <Panel title="Review queue" flush>
        <DataTable
          rows={videoModerationSample}
          rowKey={(row) => row.title}
          columns={[
            { key: "title", header: "Video", cell: (row) => <span className="font-medium">{row.title}</span> },
            { key: "player", header: "Player", cell: (row) => row.player },
            { key: "uploaded", header: "Uploaded", cell: (row) => row.uploaded },
            { key: "duration", header: "Duration", cell: (row) => row.duration },
            { key: "status", header: "Status", cell: (row) => <Badge variant={tone[row.status]}>{row.status}</Badge> },
          ]}
        />
      </Panel>
    </div>
  )
}
