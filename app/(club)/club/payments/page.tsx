import { CreditCard, Receipt } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requirePortal } from "@/lib/auth/dal"
import { previewInvoices } from "@/lib/preview/club"

const statusVariant = { Paid: "success", Due: "neutral", Overdue: "warning" } as const

export default async function ClubPaymentsPage() {
  await requirePortal("club")

  const due = previewInvoices.filter((invoice) => invoice.status !== "Paid").length

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Club" title="Payments & Invoices" description="Claim fees and membership invoices." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Invoices this year" value={previewInvoices.length} icon={Receipt} />
        <StatCard label="Outstanding" value={due} tone="muted" icon={CreditCard} />
        <StatCard label="Founding credit applied" value="£250.00" tone="success" />
        <StatCard label="Next due date" value="14 Mar 2026" tone="muted" />
      </StatGrid>

      <Panel title="Invoices" flush>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewInvoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>{invoice.description}</TableCell>
                <TableCell>{invoice.amount}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[invoice.status]}>{invoice.status}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{invoice.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  )
}
