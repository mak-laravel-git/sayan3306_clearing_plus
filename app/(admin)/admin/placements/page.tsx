import { PlacementsTable } from "@/components/admin/sample-tables"
import { Trophy } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { placementsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Football Placements" description="Completed football placements. Fee is the greater of £3,000 or 10% of first-year contract value." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Placements (12 months)" value="41" icon={Trophy} />
        <StatCard label="This quarter" value={placementsSample.length} note="▲ 2" tone="success" />
        <StatCard label="Placement fees" value="£10,500" tone="muted" note="Minimum £3,000 each" />
        <StatCard label="Avg. time to placement" value="18d" tone="muted" />
      </StatGrid>

      <PlacementsTable rows={placementsSample} />
    </div>
  )
}
