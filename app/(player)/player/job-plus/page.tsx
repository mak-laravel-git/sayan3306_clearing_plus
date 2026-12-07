import { FileText } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { SplitGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { requirePortal } from "@/lib/auth/dal"
import { jobPlusCareers, jobPlusCvStatus } from "@/lib/preview/player"
import type { JobPlusCareer } from "@/lib/preview/player"

const APPLICATION_BADGE: Record<JobPlusCareer["applicationStatus"], { label: string; variant: "success" | "warning" | "soft" | "neutral" }> = {
  not_applied: { label: "Ask my JPM", variant: "neutral" },
  applied: { label: "Ask my JPM", variant: "soft" },
  interviewing: { label: "Ask my JPM", variant: "warning" },
  offer: { label: "Ask my JPM", variant: "success" },
}

const CV_BADGE: Record<typeof jobPlusCvStatus.reviewStatus, { label: string; variant: "success" | "warning" | "neutral" }> = {
  approved: { label: "Approved", variant: "success" },
  pending: { label: "In review", variant: "warning" },
  needs_changes: { label: "Needs changes", variant: "neutral" },
}

export default async function Page() {
  await requirePortal("player")

  const cvBadge = CV_BADGE[jobPlusCvStatus.reviewStatus]

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Job+ Careers"
        description="Job+ is FREE for candidates. Opt in and manage visibility. Ask your JPM about roles — there is no self-apply."
        actions={<PreviewBadge />}
      />

      <Panel title="Job+ opt-in" description="Job+ is free for players. Under-18s need guardian consent before opting in.">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">Opt in to let a JPM prepare your CV and make introductions to verified UK employers.</p>
          <Button size="sm">Opt in to Job+</Button>
        </div>
      </Panel>

      <SplitGrid>
        <Panel title="Career opportunities" description="Roles curated for Clearing+ players outside of football.">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {jobPlusCareers.map((career) => {
              const status = APPLICATION_BADGE[career.applicationStatus]
              return (
                <Card key={career.id} size="sm" className="gap-2">
                  <div className="flex items-start justify-between gap-3 px-(--card-spacing)">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{career.title}</p>
                      <p className="text-xs text-muted-foreground">{career.company}</p>
                    </div>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>
                  <p className="px-(--card-spacing) text-xs text-muted-foreground">
                    {career.location} · {career.type}
                  </p>
                  <div className="px-(--card-spacing) pt-1">
                    <Button size="sm" variant="outline">
                      {career.applicationStatus === "not_applied" ? "Ask my JPM about this role" : "View with JPM"}
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </Panel>

        <Panel title="CV status · reviewed by JPM" action={<FileText className="size-4 text-secondary" />}>
          <p className="text-sm font-semibold text-foreground">{jobPlusCvStatus.fileName}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Jordan Ellis · Last updated {jobPlusCvStatus.lastUpdated}
          </p>
          <Badge variant={cvBadge.variant} className="mt-4">
            {cvBadge.label}
          </Badge>
          <p className="mt-4 text-sm text-muted-foreground">
            Your CV is an AI draft reviewed by your Job+ Placement Manager (JPM). You do not upload a CV yourself.
          </p>
        </Panel>
      </SplitGrid>
    </div>
  )
}
