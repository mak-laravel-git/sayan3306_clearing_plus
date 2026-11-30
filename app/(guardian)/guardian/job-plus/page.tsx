import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { jobPlusConsent } from "@/lib/preview/guardian"
import { requirePortal } from "@/lib/auth/dal"

const statusVariant = {
  Approved: "success",
  "Action needed": "warning",
  Withdrawn: "neutral",
} as const

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <WelcomeBanner eyebrow="Guardian" title="Job+ Consent" description="Approve Job+ career pathway consent." />

      <div className="flex justify-end">
        <PreviewBadge />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {jobPlusConsent.map((item) => (
          <Panel key={item.id} title={item.title} description={item.description}>
            <div className="flex items-center justify-between gap-4 rounded-lg bg-muted/60 px-4 py-3 text-sm">
              <span>Status</span>
              <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button size="sm" variant="outline" disabled>
                Withdraw
              </Button>
              <Button size="sm" disabled>
                Grant consent
              </Button>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}
