import { HiresTable } from "@/components/admin/sample-tables"
import { Briefcase } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { hiresSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Job+ Hires" description="Reported Job+ hires and 15% success fees, due 14 days after the confirmed start date." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Hires (MTD)" value="9" note="▲ 1" icon={Briefcase} />
        <StatCard label="Hires (12 months)" value={hiresSample.length * 9} />
        <StatCard label="Success fees (MTD)" value="£9,000" tone="success" />
        <StatCard label="Avg. success fee" value="£4,275" tone="muted" />
      </StatGrid>

      <HiresTable rows={hiresSample} />
    </div>
  )
}
