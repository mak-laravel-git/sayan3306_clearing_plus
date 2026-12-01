import { FoundingTable } from "@/components/admin/sample-tables"
import { BadgeCheck } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { foundingClubsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")
  const confirmed = foundingClubsSample.filter((row) => row.status === "Confirmed").length

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Founding Club Settings"
        description="Deadlines and founding benefits for early-adopter clubs."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Founding clubs" value={foundingClubsSample.length} icon={BadgeCheck} />
        <StatCard label="Confirmed" value={confirmed} tone="success" />
        <StatCard label="Pending" value={foundingClubsSample.length - confirmed} tone="muted" />
        <StatCard label="Next deadline" value="31 Dec 2026" tone="muted" />
      </StatGrid>

      <FoundingTable rows={foundingClubsSample} />
    </div>
  )
}
