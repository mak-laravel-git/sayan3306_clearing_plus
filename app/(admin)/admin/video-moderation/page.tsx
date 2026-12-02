import { VideoTable } from "@/components/admin/sample-tables"
import { Video } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"
import { videoModerationSample } from "@/lib/preview/admin"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Video Moderation" description="Highlight videos awaiting review before publishing." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Pending review" value="7" icon={Video} />
        <StatCard label="Approved (MTD)" value="22" tone="success" />
        <StatCard label="Rejected (MTD)" value="3" tone="muted" />
        <StatCard label="Avg. review time" value="4h" tone="muted" />
      </StatGrid>

      <VideoTable rows={videoModerationSample} />
    </div>
  )
}
