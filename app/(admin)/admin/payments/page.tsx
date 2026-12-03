import { PaymentsTable } from "@/components/admin/sample-tables"
import { CreditCard } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { paymentsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="GBP Payments" description="Payment ledger across player registration fees, clubs and placements." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Payments (MTD)" value={paymentsSample.length} icon={CreditCard} />
        <StatCard label="Settled" value="£2,430.00" tone="success" />
        <StatCard label="Pending" value="£980.00" tone="muted" />
        <StatCard label="Failed" value="£620.00" tone="muted" />
      </StatGrid>

      <PaymentsTable rows={paymentsSample} />
    </div>
  )
}
