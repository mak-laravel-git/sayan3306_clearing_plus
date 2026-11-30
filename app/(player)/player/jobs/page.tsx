import { Briefcase, MapPin } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { requirePortal } from "@/lib/auth/dal"
import { availableJobs } from "@/lib/preview/player"

export default async function PlayerJobsPage() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Available Jobs"
        description="Opted-in Clearing+ players can explore roles here. Ask your PPM — there's no public 1-click apply."
        actions={<PreviewBadge />}
      />

      <Panel title="Open roles" description="Every interest is mediated through your PPM before a club sees your profile.">
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {availableJobs.map((job) => (
            <Card key={job.id} size="sm" className="gap-3">
              <div className="flex items-start justify-between gap-3 px-(--card-spacing)">
                <div>
                  <p className="text-sm font-semibold text-foreground">{job.role}</p>
                  <p className="text-xs text-muted-foreground">{job.club}</p>
                </div>
                <Badge variant="soft">{job.level}</Badge>
              </div>
              <p className="px-(--card-spacing) text-sm leading-6 text-muted-foreground">{job.summary}</p>
              <div className="flex items-center justify-between gap-3 px-(--card-spacing) pt-1">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3.5" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="size-3.5" />
                    {job.posted}
                  </span>
                </div>
                <Button size="sm">Ask my PPM</Button>
              </div>
            </Card>
          ))}
        </div>
      </Panel>
    </div>
  )
}
