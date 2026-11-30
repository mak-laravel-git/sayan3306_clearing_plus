import { QueueTable } from "@/components/ppm/queue-table"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { requirePortal } from "@/lib/auth/dal"

const rows = [
  { item: "Claim credibility check", priority: "High", age: "2h" },
  { item: "AI CV draft review", priority: "Medium", age: "5h" },
  { item: "Safeguarding follow-up", priority: "High", age: "1d" },
]

export default async function Page() {
  await requirePortal("ppm")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Placement Manager" title="Introductions & Hires" description="Employer introductions and hires." />
      <Panel title="Introductions & Hires" flush>
        <QueueTable rows={rows} />
      </Panel>
    </div>
  )
}
