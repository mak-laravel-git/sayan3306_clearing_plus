import { Badge } from "@/components/ui/badge"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { claimNotifications } from "@/lib/preview/guardian"
import { requirePortal } from "@/lib/auth/dal"

const stageVariant = {
  Submitted: "neutral",
  "PPM Review": "soft",
  Approved: "success",
  "Player Discussion": "warning",
  Trial: "soft",
  Placement: "success",
} as const

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <WelcomeBanner eyebrow="Guardian" title="Claim Notifications" description="Claims involving your linked player." />

      <Panel title="Claim Notifications" action={<PreviewBadge />} flush>
        {claimNotifications.length === 0 ? (
          <p className="px-6 py-4 text-sm text-muted-foreground">No claim notifications yet.</p>
        ) : (
          <ul className="divide-y divide-slate-200/80">
            {claimNotifications.map((claim) => (
              <li key={claim.id} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {claim.id} · {claim.club}
                  </p>
                  <p className="text-sm text-muted-foreground">{claim.note}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <Badge variant={stageVariant[claim.stage]}>{claim.stage}</Badge>
                  <span className="text-xs text-muted-foreground">{claim.updatedAt}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  )
}
