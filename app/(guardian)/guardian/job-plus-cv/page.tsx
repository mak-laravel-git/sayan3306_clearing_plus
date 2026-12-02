import { FileText } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Guardian"
        title="Approve the final CV before it is published"
        description="Job+ start consent is separate. This second step approves the human-reviewed final CV before employers can see it."
        actions={<PreviewBadge />}
      />

      <Panel title="Final CV preview · Jordan Ellis" description="No direct contact details. Contact via the platform — handled by the Job+ Placement Manager (JPM).">
        <div className="rounded-xl border bg-muted/40 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold">Jordan Ellis</p>
              <p className="text-sm text-muted-foreground">Operations pathway · Sample CV</p>
            </div>
            <Badge variant="warning">Awaiting guardian approval</Badge>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Leadership · Communication · Resilience</li>
            <li>Contact: Shared after introduction</li>
            <li>Reviewed by a Job+ Placement Manager (JPM)</li>
          </ul>
          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <FileText className="size-3.5" aria-hidden />
            Employers see this only after you approve.
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <Button variant="outline">Request changes</Button>
          <Button>Approve &amp; publish to employers</Button>
        </div>
      </Panel>
    </div>
  )
}
