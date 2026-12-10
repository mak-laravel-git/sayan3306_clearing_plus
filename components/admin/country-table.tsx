"use client"

import { Download } from "lucide-react"

import { ManagedList } from "@/components/portal-ui/managed-list"
import { Button } from "@/components/ui/button"
import type { CountryReportRow } from "@/lib/admin/finance"

/** Download what is on the table as a CSV file. */
function exportCsv(rows: CountryReportRow[]) {
  const header = ["Country", "Clubs", "Active clubs", "Activation %", "Players", "Registration revenue (GBP)"]
  const lines = rows.map((row) => [row.country, row.clubs, row.active_clubs, row.activation_percent, row.players, (row.revenue_minor / 100).toFixed(2)].map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
  const url = URL.createObjectURL(new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "country-report.csv"
  link.click()
  URL.revokeObjectURL(url)
}

export function CountryReportTable({ rows }: { rows: CountryReportRow[] }) {
  return (
    <ManagedList
      title="Countries"
      description="Players count for their nationality. Activation is active clubs out of the clubs on the directory."
      rows={rows}
      rowKey={(row) => row.country}
      pageSize={15}
      searchText={(row) => row.country}
      searchPlaceholder="Search country"
      toolbarEnd={<Button variant="outline" size="sm" onClick={() => exportCsv(rows)}><Download data-icon="inline-start" aria-hidden /> Export CSV</Button>}
      columns={[
        { key: "country", header: "Country", cell: (row) => <span className="font-medium">{row.country}</span> },
        { key: "clubs", header: "Clubs", align: "right", cell: (row) => row.clubs },
        { key: "active", header: "Active clubs", align: "right", cell: (row) => row.active_clubs },
        { key: "pct", header: "Activation", align: "right", cell: (row) => `${row.activation_percent}%` },
        { key: "players", header: "Players", align: "right", cell: (row) => row.players },
        { key: "revenue", header: "Registration revenue", align: "right", cell: (row) => row.revenue },
      ]}
    />
  )
}
