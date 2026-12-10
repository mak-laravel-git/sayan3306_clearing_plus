"use client"

import { Download } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState, useTransition } from "react"
import { toast } from "sonner"

import { saveCountryAction } from "@/app/(admin)/admin/country-reports/actions"
import { WorldMap } from "@/components/admin/world-map"
import { SelectField } from "@/components/forms/select-field"
import { ManagedList } from "@/components/portal-ui/managed-list"
import { Panel } from "@/components/portal-ui/panel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { CountryReportRow } from "@/lib/admin/finance"

const LIGHT = { green: "success", amber: "warning", blue: "soft", grey: "neutral" } as const
const LIGHT_LABEL = { green: "Live", amber: "Live, no manager", blue: "Targeted", grey: "Not active" } as const

/** Download what is on the table as a CSV file. */
function exportCsv(rows: CountryReportRow[]) {
  const header = ["Country", "Status", "National Manager", "Target %", "Clubs", "Active clubs", "Activation %", "Players", "Registration revenue (GBP)"]
  const lines = rows.map((row) => [row.country, LIGHT_LABEL[row.light], row.national_manager ?? "", row.target_percent ?? "", row.clubs, row.active_clubs, row.activation_percent, row.players, (row.revenue_minor / 100).toFixed(2)].map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
  const url = URL.createObjectURL(new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "country-report.csv"
  link.click()
  URL.revokeObjectURL(url)
}

export function CountryReportTable({ rows, period }: { rows: CountryReportRow[]; period: string }) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const [editing, setEditing] = useState<string | null>(null)
  const [form, setForm] = useState({ status: "inactive", manager: "", target: "" })

  function open(country: string) {
    const row = rows.find((item) => item.country === country)
    setForm({ status: row?.status ?? "inactive", manager: row?.national_manager ?? "", target: row?.target_percent?.toString() ?? "" })
    setEditing(country)
  }

  function save() {
    if (!editing) return
    start(async () => {
      const result = await saveCountryAction(editing, { status: form.status, national_manager: form.manager.trim() || null, target_percent: form.target === "" ? null : Number(form.target) })
      if (result.ok) {
        toast.success(result.message)
        setEditing(null)
        router.refresh()
      } else {
        toast.error(result.message)
      }
    })
  }

  return (
    <>
      <Panel title="World map" description="Click a country to set its status, National Manager and target.">
        <WorldMap rows={rows} onSelect={open} />
      </Panel>

      <ManagedList
        title="Countries"
        description="Players count for their nationality. Activation is active clubs out of the clubs on the directory."
        rows={rows}
        rowKey={(row) => row.country}
        pageSize={15}
        searchText={(row) => row.country}
        searchPlaceholder="Search country"
        toolbarEnd={<><div className="w-44"><SelectField value={period} onChange={(value) => router.push(`/admin/country-reports?period=${value || "all"}`)} options={[{ value: "all", label: "All time" }, { value: "12m", label: "Last 12 months" }, { value: "ytd", label: "This year" }, { value: "month", label: "This month" }]} /></div><Button variant="outline" size="sm" onClick={() => exportCsv(rows)}><Download data-icon="inline-start" aria-hidden /> Export CSV</Button></>}
        columns={[
          { key: "country", header: "Country", cell: (row) => <span className="font-medium">{row.country}</span> },
          { key: "status", header: "Status", cell: (row) => <Badge variant={LIGHT[row.light]}>{LIGHT_LABEL[row.light]}</Badge> },
          { key: "manager", header: "National Manager", cell: (row) => row.national_manager ?? "—" },
          { key: "active", header: "Active clubs", align: "right", cell: (row) => `${row.active_clubs} / ${row.clubs}` },
          { key: "pct", header: "Activation", align: "right", cell: (row) => `${row.activation_percent}%${row.target_percent ? ` of ${row.target_percent}%` : ""}` },
          { key: "players", header: "Players", align: "right", cell: (row) => row.players },
          { key: "revenue", header: "Registration revenue", align: "right", cell: (row) => row.revenue },
        ]}
        actions={(row) => [{ label: "Edit country", onSelect: () => open(row.country) }]}
      />

      <Dialog open={editing !== null} onOpenChange={(value) => !value && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing}</DialogTitle>
            <DialogDescription>A country is green when it is live and has a National Manager, amber when it is live without one.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="cr-status">Status</Label>
              <SelectField id="cr-status" value={form.status} onChange={(value) => setForm((current) => ({ ...current, status: value || "inactive" }))} options={[{ value: "live", label: "Live" }, { value: "targeted", label: "Targeted" }, { value: "inactive", label: "Not active" }]} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="cr-manager">National Manager</Label>
              <Input id="cr-manager" value={form.manager} onChange={(event) => setForm((current) => ({ ...current, manager: event.target.value }))} maxLength={120} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="cr-target">Club activation target (%)</Label>
              <Input id="cr-target" type="number" min={0} max={100} value={form.target} onChange={(event) => setForm((current) => ({ ...current, target: event.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
            <Button disabled={pending} onClick={save}>{pending ? "Saving…" : "Save"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
