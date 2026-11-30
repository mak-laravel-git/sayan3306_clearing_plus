import { Eye, PlayCircle } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { requirePortal } from "@/lib/auth/dal"
import { videoUploads } from "@/lib/preview/player"
import type { VideoUpload } from "@/lib/preview/player"

const STATUS_BADGE: Record<VideoUpload["status"], { label: string; variant: "success" | "warning" | "neutral" }> = {
  approved: { label: "Approved", variant: "success" },
  pending: { label: "In moderation", variant: "warning" },
  rejected: { label: "Rejected", variant: "neutral" },
}

export default async function Page() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Video Uploads"
        description="Highlight videos awaiting moderation."
        actions={
          <>
            <PreviewBadge />
            <Button size="sm">Upload video</Button>
          </>
        }
      />

      <Panel title="Your videos" description="Clubs only see videos once they're approved by moderation.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {videoUploads.map((video) => {
            const status = STATUS_BADGE[video.status]
            return (
              <Card key={video.id} size="sm" className="gap-3">
                <div className="flex aspect-video items-center justify-center rounded-lg bg-secondary/5 text-secondary/40">
                  <PlayCircle className="size-10" />
                </div>
                <div className="px-(--card-spacing)">
                  <p className="text-sm font-semibold text-foreground">{video.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {video.category} · {video.duration} · {video.uploadedAt}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <Badge variant={status.variant}>{status.label}</Badge>
                    {video.status === "approved" ? (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Eye className="size-3.5" />
                        {video.views}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </Panel>
    </div>
  )
}
