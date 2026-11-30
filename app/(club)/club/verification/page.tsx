import { BadgeCheck, CircleAlert, Clock } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { previewVerification, type PreviewVerificationItem } from "@/lib/preview/club"

const icon: Record<PreviewVerificationItem["status"], typeof BadgeCheck> = {
  Verified: BadgeCheck,
  "In review": Clock,
  "Action needed": CircleAlert,
}

const variant: Record<PreviewVerificationItem["status"], "success" | "neutral" | "warning"> = {
  Verified: "success",
  "In review": "neutral",
  "Action needed": "warning",
}

export default async function ClubVerificationPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Club" title="Club Verification" description="Verification status and evidence." actions={<PreviewBadge />} />

      <Panel title="Checklist" flush>
        <ul className="divide-y divide-slate-200/80">
          {previewVerification.map((item) => {
            const Icon = icon[item.status]
            return (
              <li key={item.label} className="flex items-center justify-between gap-3 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <div>
                    <p className="font-medium text-slate-900">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
                <Badge variant={variant[item.status]}>{item.status}</Badge>
              </li>
            )
          })}
        </ul>
      </Panel>
    </div>
  )
}
