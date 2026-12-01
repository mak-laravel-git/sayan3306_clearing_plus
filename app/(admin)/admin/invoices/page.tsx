import { InvoicesTable } from "@/components/admin/sample-tables"
import { Receipt } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { invoicesSample } from "@/lib/preview/admin"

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

      <InvoicesTable rows={invoicesSample} />
    </div>
  )
}
