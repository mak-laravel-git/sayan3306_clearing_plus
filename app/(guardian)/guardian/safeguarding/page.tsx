import { ShieldAlert } from "lucide-react"

import { SafeguardingForm } from "@/components/guardian/safeguarding-form"
import { formatDate } from "@/components/portal-ui/format"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { getOwnSafeguardingReports } from "@/lib/account/api"
import { safeguardingCategories, safeguardingStatusLabels } from "@/lib/account/safeguarding"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")
  const reports = await getOwnSafeguardingReports()

  return (
    <div className="space-y-6">
      <RouteReady />
      <PageHeader title="Report a Concern" description="Send a private report about a concern to the Clearing+ safeguarding team." />
      <Alert>
        <ShieldAlert aria-hidden />
        <AlertTitle>In the UK, call 999 if a child is in immediate danger</AlertTitle>
        <AlertDescription>The safeguarding team does not monitor this form around the clock.</AlertDescription>
      </Alert>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Tell us what happened">
          <SafeguardingForm />
        </Panel>
        <Panel title="Your reports" description="Up to 100 of your most recent reports.">
          {reports.length ? <ul className="divide-y">
            {reports.map((report) => (
              <li key={report.id} className="space-y-2 py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">{safeguardingCategories[report.category] ?? "Concern"}</p>
                  <Badge variant="outline">{safeguardingStatusLabels[report.status]}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Report #{report.id} · {formatDate(report.created_at)}</p>
                <p className="whitespace-pre-wrap wrap-anywhere text-sm">{report.summary}</p>
              </li>
            ))}
          </ul> : <p className="text-sm text-muted-foreground">You have no reports.</p>}
        </Panel>
      </div>
    </div>
  )
}
