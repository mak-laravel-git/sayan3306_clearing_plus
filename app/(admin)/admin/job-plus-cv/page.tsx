import { FileText } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { jobPlusCvSample } from "@/lib/preview/admin"

const tone = { Approved: "success", Pending: "soft", "Changes requested": "warning" } as const

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Job+ CV Review" description="AI-drafted CVs awaiting approval before release." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Submitted (MTD)" value={jobPlusCvSample.length} icon={FileText} />
        <StatCard label="Approved" value="1" tone="success" />
        <StatCard label="Pending review" value="1" tone="muted" />
        <StatCard label="Changes requested" value="1" tone="muted" />
      </StatGrid>

      <Panel title="Recent submissions" flush>
        <DataTable
          rows={jobPlusCvSample}
          rowKey={(row) => row.candidate}
          columns={[
            { key: "candidate", header: "Candidate", cell: (row) => <span className="font-medium">{row.candidate}</span> },
            { key: "role", header: "Target role", cell: (row) => row.role },
            { key: "submitted", header: "Submitted", cell: (row) => row.submitted },
            { key: "reviewer", header: "Reviewer", cell: (row) => row.reviewer },
            { key: "status", header: "Status", cell: (row) => <Badge variant={tone[row.status]}>{row.status}</Badge> },
          ]}
        />
      </Panel>
    </div>
  )
}
