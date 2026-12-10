"use client"

import { Download } from "lucide-react"

import { SelectField } from "@/components/forms/select-field"
import { Button } from "@/components/ui/button"

/** A country filter and a CSV export for an admin list; the list filters its own rows. */
export function CountryFilterBar({ countries, value, onChange, onExport }: { countries: string[]; value: string; onChange: (value: string) => void; onExport: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border/60 px-4 py-3">
      <div className="w-full sm:w-56">
        <SelectField value={value} onChange={(next) => onChange(next || "all")} options={[{ value: "all", label: "All countries" }, ...countries.map((country) => ({ value: country, label: country }))]} />
      </div>
      <Button variant="outline" size="sm" onClick={onExport}><Download data-icon="inline-start" aria-hidden /> Export CSV</Button>
    </div>
  )
}
