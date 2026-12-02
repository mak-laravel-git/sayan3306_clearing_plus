import { CheckCircle2, Handshake, ShieldCheck, Video } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { playerProgress, progressStats } from "@/lib/preview/guardian"
import { requirePortal } from "@/lib/auth/dal"

const statusVariant = {
  Complete: "success",
  "In progress": "soft",
  Pending: "warning",
} as const

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <WelcomeBanner eyebrow="Guardian" title="Player Progress" description="Follow linked player activity." />

      <StatGrid>
        <StatCard label="Active claims" value={progressStats.claimsActive} icon={Handshake} />
        <StatCard
          label="Videos approved"
          value={`${progressStats.videosApproved}/${progressStats.videosTotal}`}
          icon={Video}
          tone="success"
        />
        <StatCard label="Verification status" value={progressStats.verification} icon={ShieldCheck} tone="success" />
        <StatCard label="Milestones complete" value={playerProgress.filter((p) => p.status === "Complete").length} icon={CheckCircle2} />
      </StatGrid>

      <Panel title="Player Progress" action={<PreviewBadge />} flush>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b border-slate-200/80 text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th className="px-6 py-3 font-medium">Item</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              {playerProgress.map((row) => (
                <tr key={row.id}>
                  <td className="px-6 py-3 font-medium text-foreground">
                    {row.label}
                    {row.note ? <p className="text-xs font-normal text-muted-foreground">{row.note}</p> : null}
                  </td>
                  <td className="px-6 py-3">
                    <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
                  </td>
                  <td className="px-6 py-3 text-muted-foreground">{row.updatedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  )
}
