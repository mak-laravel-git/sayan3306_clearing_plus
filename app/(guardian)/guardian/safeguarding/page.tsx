import { LifeBuoy, ShieldAlert, ShieldCheck, Timer } from "lucide-react"

import { SafeguardingForm } from "@/components/guardian/safeguarding-form"
import { DataTable } from "@/components/portal-ui/data-table"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { pastReports, safeguardingContacts } from "@/lib/preview/guardian"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Guardian"
        title="Report a Concern"
        description="Raise a safeguarding concern. Our safeguarding lead reads every report in confidence."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Reports sent" value={pastReports.length} icon={ShieldAlert} note="Since you joined" tone="muted" />
        <StatCard label="Resolved" value={1} icon={ShieldCheck} note="Closed with an outcome" tone="success" />
        <StatCard label="Reply time" value="24h" icon={Timer} note="Typical first response" tone="muted" />
        <StatCard label="Support lines" value={safeguardingContacts.length} icon={LifeBuoy} note="Available any time" tone="primary" />
      </StatGrid>

      <Alert>
        <ShieldAlert aria-hidden />
        <AlertTitle>If a child is in immediate danger, call 999</AlertTitle>
        <AlertDescription>Use this form for concerns about contact, messages or club conduct. It is not monitored around the clock.</AlertDescription>
      </Alert>

      <SplitGrid>
        <Panel title="Tell us what happened" description="Your report goes only to the safeguarding team.">
          <SafeguardingForm />
        </Panel>

        <Panel title="Get help now">
          <ul className="flex flex-col gap-4">
            {safeguardingContacts.map((contact) => (
              <li key={contact.name} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                <p className="text-sm font-semibold">{contact.name}</p>
                <p className="text-sm text-muted-foreground">{contact.detail}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>

      <Panel title="Your previous reports" flush>
        <DataTable
          columns={[
            { key: "id", header: "Reference", cell: (row) => <span className="font-medium">{row.id}</span> },
            { key: "date", header: "Date", cell: (row) => <span className="text-muted-foreground">{row.date}</span> },
            { key: "summary", header: "Summary", cell: (row) => row.summary },
            { key: "status", header: "Status", align: "right", cell: (row) => <Badge variant={row.status === "Resolved" ? "success" : "warning"}>{row.status}</Badge> },
          ]}
          rows={pastReports}
          rowKey={(row) => row.id}
        />
      </Panel>
    </div>
  )
}
