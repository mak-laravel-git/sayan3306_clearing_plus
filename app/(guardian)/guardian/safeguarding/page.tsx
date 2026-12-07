import { FileText, Phone } from "lucide-react"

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
      <PageHeader eyebrow="Guardian" title="Report a Concern" description="Send a private report about a concern to the Clearing+ safeguarding team." />
      <Alert variant="destructive" className="border-red-200 bg-red-50">
        <Phone aria-hidden />
        <AlertTitle>In the UK, call 999 if a child is in immediate danger</AlertTitle>
        <AlertDescription>The safeguarding team does not monitor this form around the clock. For anything urgent, call the emergency services first.</AlertDescription>
      </Alert>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Tell us what happened" description="Only the safeguarding team can read it. Be as specific as you can.">
          <SafeguardingForm />
        </Panel>
        <Panel title="Your reports" description="Up to 100 of your most recent reports.">
          {reports.length ? <ul className="grid gap-3">
            {reports.map((report) => (
              <li key={report.id} className="space-y-2 rounded-xl border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">{safeguardingCategories[report.category] ?? "Concern"}</p>
                  <Badge variant="outline">{safeguardingStatusLabels[report.status]}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Report #{report.id} · {formatDate(report.created_at)}</p>
                <p className="whitespace-pre-wrap wrap-anywhere text-sm">{report.summary}</p>
              </li>
            ))}
          </ul> : <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-muted/30 px-6 py-10 text-center">
            <FileText className="size-6 text-muted-foreground" aria-hidden />
            <p className="font-medium">You have no reports</p>
            <p className="text-sm text-muted-foreground">Anything you send appears here with its status.</p>
          </div>}
        </Panel>
      </div>
    </div>
  )
}
