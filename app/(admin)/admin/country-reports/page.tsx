import { CountryTable } from "@/components/admin/sample-tables"
import { Globe2 } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { countryReportsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Country Reports"
        description="Players and clubs by market, with growth trend."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Markets live" value={countryReportsSample.length} icon={Globe2} />
        <StatCard label="Fastest growing" value="Nigeria" note="+14.2% MoM" tone="success" />
        <StatCard label="Total players" value={countryReportsSample.reduce((a, r) => a + r.players, 0)} />
        <StatCard label="Total clubs" value={countryReportsSample.reduce((a, r) => a + r.clubs, 0)} />
      </StatGrid>

      <CountryTable rows={countryReportsSample} />
    </div>
  )
}
