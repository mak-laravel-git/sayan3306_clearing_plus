import { Video } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { requirePortal } from "@/lib/auth/dal"

/** No player video has been uploaded yet, so there is nothing to review; the page says so instead of showing made-up numbers. */
export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Video Moderation" description="Highlight videos waiting for review before they are published." />

      <StatGrid>
        <StatCard label="Pending review" value={0} icon={Video} />
        <StatCard label="Approved this month" value={0} tone="muted" />
        <StatCard label="Rejected this month" value={0} tone="muted" />
      </StatGrid>

      <Panel title="Review queue">
        <div className="flex flex-col items-center gap-2 py-10 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground"><Video className="size-5" aria-hidden /></span>
          <p className="font-medium">No videos to review</p>
          <p className="max-w-md text-sm text-muted-foreground">Players cannot upload highlight videos yet. When they can, each upload will wait here until you approve or reject it.</p>
        </div>
      </Panel>
    </div>
  )
}
