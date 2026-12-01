import { CvTable } from "@/components/admin/sample-tables"
import { FileText } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { jobPlusCvSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Job+ CV Review" description="AI-drafted CVs awaiting approval before release." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Submitted (MTD)" value={jobPlusCvSample.length} icon={FileText} />
        <StatCard label="Approved" value="1" tone="success" />
        <StatCard label="Pending review" value="1" tone="muted" />
        <StatCard label="Changes requested" value="1" tone="muted" />
      </StatGrid>

      <CvTable rows={jobPlusCvSample} />
    </div>
  )
}
