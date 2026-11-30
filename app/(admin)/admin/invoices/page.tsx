import { Receipt } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { invoicesSample } from "@/lib/preview/admin"

const tone = { Paid: "success", Due: "soft", Overdue: "destructive" } as const

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Invoices" description="Platform invoices issued to clubs and partners." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Issued (MTD)" value={invoicesSample.length} icon={Receipt} />
        <StatCard label="Paid" value="£2,650.00" tone="success" />
        <StatCard label="Outstanding" value="£980.00" tone="muted" />
        <StatCard label="Overdue" value="£620.00" tone="muted" />
      </StatGrid>

      <Panel title="Recent invoices" flush>
        <DataTable
          rows={invoicesSample}
          rowKey={(row) => row.id}
          columns={[
            { key: "id", header: "Invoice", cell: (row) => <span className="font-medium">{row.id}</span> },
            { key: "billedTo", header: "Billed to", cell: (row) => row.billedTo },
            { key: "issued", header: "Issued", cell: (row) => row.issued },
            { key: "amount", header: "Amount", align: "right", cell: (row) => row.amount },
            { key: "status", header: "Status", cell: (row) => <Badge variant={tone[row.status]}>{row.status}</Badge> },
          ]}
        />
      </Panel>
    </div>
  )
}
