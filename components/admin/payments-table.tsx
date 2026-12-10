"use client"

import { ManagedList, StatusPill } from "@/components/portal-ui/managed-list"
import { formatDate } from "@/components/portal-ui/format"
import { PersonCell } from "@/components/portal-ui/person-cell"
import type { PaymentLine } from "@/lib/admin/finance"

const LABEL: Record<PaymentLine["status"], string> = {
  paid: "Paid",
  pending: "Pending",
  failed: "Failed",
  cancelled: "Cancelled",
  refunded: "Refunded",
}

const TONES = { Paid: "success", Pending: "soft", Failed: "destructive", Cancelled: "soft", Refunded: "warning" } as const

export function PaymentsTable({ rows }: { rows: PaymentLine[] }) {
  return (
    <ManagedList
      title="Payments"
      rows={rows}
      rowKey={(row) => row.id}
      pageSize={10}
      searchText={(row) => `${row.id} ${row.payer} ${row.player ?? ""} ${row.reference ?? ""}`}
      searchPlaceholder="Search reference, payer or player"
      tabs={[
        { value: "all", label: "All", match: () => true },
        ...Object.values(LABEL).map((label) => ({ value: label, label, match: (row: PaymentLine) => LABEL[row.status] === label })),
      ]}
      columns={[
        { key: "id", header: "Reference", cell: (row) => <span className="font-medium">{row.id}</span> },
        { key: "kind", header: "For", cell: (row) => row.kind },
        { key: "payer", header: "Payer", cell: (row) => <PersonCell name={row.payer} /> },
        { key: "method", header: "Method", cell: (row) => <span className="capitalize">{row.method}</span> },
        { key: "date", header: "Date", cell: (row) => formatDate(row.at) },
        { key: "amount", header: "Amount", align: "right", cell: (row) => row.amount },
        { key: "status", header: "Status", cell: (row) => <StatusPill status={LABEL[row.status]} tones={TONES} /> },
      ]}
    />
  )
}
