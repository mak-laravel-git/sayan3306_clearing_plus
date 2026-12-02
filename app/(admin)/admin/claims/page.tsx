import { ClaimsTable } from "@/components/admin/sample-tables"
import { Handshake } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { claimsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Claims Management"
        description="Platform-wide claim oversight across clubs and players."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Open claims" value="128" note="▲ 4 this week" icon={Handshake} />
        <StatCard label="Awaiting PPM review" value="17" note="-2 vs last week" tone="muted" />
        <StatCard label="Approved (MTD)" value="34" note="▲ 6" tone="success" />
        <StatCard label="Avg. time to placement" value="18d" note="▼ 2d" tone="muted" />
      </StatGrid>

      <ClaimsTable rows={claimsSample} />
    </div>
  )
}
