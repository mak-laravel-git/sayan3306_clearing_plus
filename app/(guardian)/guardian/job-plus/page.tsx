import { Briefcase, FileText, ShieldCheck, ShieldQuestion } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { requirePortal } from "@/lib/auth/dal"
import { jobPlusConsent } from "@/lib/preview/guardian"

const statusVariant = {
  Approved: "success",
  "Action needed": "warning",
  Withdrawn: "neutral",
} as const

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Guardian"
        title="Job+ Consent"
        description="Job+ is the career pathway outside football. It needs its own consent, separate from the football profile."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Consents" value={jobPlusConsent.length} icon={FileText} note="Job+ related" tone="muted" />
        <StatCard label="Approved" value={jobPlusConsent.filter((item) => item.status === "Approved").length} icon={ShieldCheck} note="Active now" tone="success" />
        <StatCard label="Action needed" value={jobPlusConsent.filter((item) => item.status === "Action needed").length} icon={ShieldQuestion} note="Needs your decision" tone="primary" />
        <StatCard label="Employers" value="Verified" icon={Briefcase} note="Never see under-18 photos" tone="muted" />
      </StatGrid>

      <Alert>
        <AlertTitle>Your child can still use football features without Job+</AlertTitle>
        <AlertDescription>Withdraw any consent at any time and employers lose access straight away.</AlertDescription>
      </Alert>

      <SplitGrid>
        <div className="grid gap-6 lg:grid-cols-2 xl:col-span-2">
          {jobPlusConsent.map((item) => (
            <Panel key={item.id} title={item.title} description={item.description} action={<Badge variant={statusVariant[item.status]}>{item.status}</Badge>}>
              <div className="flex items-center justify-between gap-4 rounded-lg bg-muted/60 px-4 py-3 text-sm">
                <span>Share with employers</span>
                <Switch defaultChecked={item.status === "Approved"} aria-label={item.title} />
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <Button size="sm" variant="outline">
                  Withdraw
                </Button>
                <Button size="sm">Grant consent</Button>
              </div>
            </Panel>
          ))}
        </div>
        <Panel title="What employers see">
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm text-muted-foreground">
            <li>First name and age band</li>
            <li>Skills and CV summary, anonymised</li>
            <li>Location region, not address</li>
            <li>Never photos or contact details</li>
          </ul>
        </Panel>
      </SplitGrid>
    </div>
  )
}
