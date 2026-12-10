import { CreditCard } from "lucide-react"

import { PaymentsTable } from "@/components/admin/payments-table"
import { PageHeader } from "@/components/portal-ui/page-header"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { gbp, getPayments } from "@/lib/admin/finance"
import { requirePermission } from "@/lib/auth/dal"

export default async function Page() {
  await requirePermission("registrations.review", "admin")
  const { payments, stats } = await getPayments()

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="GBP Payments" description="Every registration fee, renewal and placement fee received, with abandoned and failed attempts." />

      <StatGrid>
        <StatCard label="Received this month" value={gbp(stats.received_month_minor)} note={`${stats.payments_month} payments`} icon={CreditCard} tone="success" />
        <StatCard label="Waiting to be paid" value={stats.pending} tone="muted" />
        <StatCard label="Failed" value={stats.failed} tone="muted" />
        <StatCard label="Refunded" value={gbp(stats.refunded_minor)} tone="muted" />
      </StatGrid>

      <PaymentsTable rows={payments} />
    </div>
  )
}
