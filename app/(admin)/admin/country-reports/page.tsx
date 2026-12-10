import { Globe2 } from "lucide-react"

import { CountryReportTable } from "@/components/admin/country-table"
import { PageHeader } from "@/components/portal-ui/page-header"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { getCountryReports } from "@/lib/admin/finance"
import { requirePermission } from "@/lib/auth/dal"

export default async function Page({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  await requirePermission("registrations.review", "admin")
  const { period } = await searchParams
  const chosen = ["12m", "ytd", "month"].includes(period ?? "") ? (period as string) : "all"
  const { rows, totals } = await getCountryReports(chosen)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Country Reports" description="Club activation, registered players and registration revenue in each country, counted from the real records." />

      <StatGrid>
        <StatCard label="Countries with activity" value={totals.countries} icon={Globe2} />
        <StatCard label="Active clubs" value={totals.active_clubs} tone="muted" />
        <StatCard label="Registered players" value={totals.players} tone="muted" />
        <StatCard label="Registration revenue" value={totals.revenue} tone="success" />
      </StatGrid>

      <CountryReportTable rows={rows} period={chosen} />
    </div>
  )
}
