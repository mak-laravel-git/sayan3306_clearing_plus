import { CreditCard } from "lucide-react"

import { DataTable } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { paymentsSample } from "@/lib/preview/admin"

const tone = { Settled: "success", Pending: "soft", Failed: "destructive" } as const

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="GBP Payments" description="Payment ledger across memberships, clubs and placements." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Payments (MTD)" value={paymentsSample.length} icon={CreditCard} />
        <StatCard label="Settled" value="£2,430.00" tone="success" />
        <StatCard label="Pending" value="£980.00" tone="muted" />
        <StatCard label="Failed" value="£620.00" tone="muted" />
      </StatGrid>

      <Panel title="Recent payments" flush>
        <DataTable
          rows={paymentsSample}
          rowKey={(row) => row.id}
          columns={[
            { key: "id", header: "Reference", cell: (row) => <span className="font-medium">{row.id}</span> },
            { key: "payer", header: "Payer", cell: (row) => row.payer },
            { key: "method", header: "Method", cell: (row) => row.method },
            { key: "date", header: "Date", cell: (row) => row.date },
            { key: "amount", header: "Amount", align: "right", cell: (row) => row.amount },
            { key: "status", header: "Status", cell: (row) => <Badge variant={tone[row.status]}>{row.status}</Badge> },
          ]}
        />
      </Panel>
    </div>
  )
}
