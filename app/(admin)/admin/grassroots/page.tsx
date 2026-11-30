import { Sprout } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { grassrootsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Give Back to Grassroots"
        description="5% reinvestment reporting by quarter and recipient."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Reinvested (12 months)" value="£10,865" icon={Sprout} tone="success" />
        <StatCard label="Recipients funded" value="4" />
        <StatCard label="This quarter" value="£3,120" tone="muted" />
        <StatCard label="Reinvestment rate" value="5.0%" tone="muted" />
      </StatGrid>

      <Panel title="Quarterly reinvestment" flush>
        <DataTable
          rows={grassrootsSample}
          rowKey={(row) => row.period}
          columns={[
            { key: "period", header: "Period", cell: (row) => <span className="font-medium">{row.period}</span> },
            { key: "revenue", header: "Platform revenue", align: "right", cell: (row) => row.revenue },
            { key: "reinvested", header: "Reinvested (5%)", align: "right", cell: (row) => row.reinvested },
            { key: "recipient", header: "Recipient", cell: (row) => row.recipient },
          ]}
        />
      </Panel>
    </div>
  )
}
