import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { DataTable } from "@/components/portal-ui/data-table"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { paymentHistory } from "@/lib/preview/player"
import type { PaymentRecord } from "@/lib/preview/player"

const STATUS_BADGE: Record<PaymentRecord["status"], { label: string; variant: "success" | "warning" | "neutral" }> = {
  paid: { label: "Paid", variant: "success" },
  pending: { label: "Pending", variant: "warning" },
  failed: { label: "Failed", variant: "neutral" },
}

export default async function Page() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Payment History"
        description="Registration fees and receipts."
        actions={<PreviewBadge />}
      />

      <Panel title="Transactions" flush>
        <DataTable<PaymentRecord>
          columns={[
            { key: "id", header: "Reference", cell: (row) => <span className="font-medium text-foreground">{row.id}</span> },
            { key: "description", header: "Description", cell: (row) => row.description },
            { key: "date", header: "Date", cell: (row) => <span className="text-muted-foreground">{row.date}</span> },
            { key: "amount", header: "Amount", align: "right", cell: (row) => <span className="font-medium text-foreground">{row.amount}</span> },
            {
              key: "status",
              header: "Status",
              align: "right",
              cell: (row) => {
                const status = STATUS_BADGE[row.status]
                return <Badge variant={status.variant}>{status.label}</Badge>
              },
            },
          ]}
          rows={paymentHistory}
          rowKey={(row) => row.id}
        />
      </Panel>
    </div>
  )
}
