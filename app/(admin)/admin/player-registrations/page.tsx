import { RegistrationsTable } from "@/components/admin/sample-tables"
import { Users } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { registrationsSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Player Registrations" description="Registration and verification pipeline." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="In pipeline" value={registrationsSample.length} icon={Users} />
        <StatCard label="Verified (MTD)" value="18" tone="success" />
        <StatCard label="Awaiting guardian consent" value="3" tone="muted" />
        <StatCard label="Flagged documents" value="1" tone="muted" />
      </StatGrid>

      <RegistrationsTable rows={registrationsSample} />
    </div>
  )
}
