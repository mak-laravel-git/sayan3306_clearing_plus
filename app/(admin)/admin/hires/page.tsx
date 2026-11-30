import { Briefcase } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { hiresSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Job+ Hires" description="Reported Job+ hires and introduction fees." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Hires (MTD)" value="9" note="▲ 1" icon={Briefcase} />
        <StatCard label="Hires (12 months)" value={hiresSample.length * 9} />
        <StatCard label="Introduction fees (MTD)" value="£3,650" tone="success" />
        <StatCard label="Avg. fee" value="£912" tone="muted" />
      </StatGrid>

      <Panel title="Recent hires" flush>
        <DataTable
          rows={hiresSample}
          rowKey={(row) => row.candidate}
          columns={[
            { key: "candidate", header: "Candidate", cell: (row) => <span className="font-medium">{row.candidate}</span> },
            { key: "employer", header: "Employer", cell: (row) => row.employer },
            { key: "role", header: "Role", cell: (row) => row.role },
            { key: "placed", header: "Placed", cell: (row) => row.placed },
            { key: "fee", header: "Fee", align: "right", cell: (row) => row.fee },
          ]}
        />
      </Panel>
    </div>
  )
}
