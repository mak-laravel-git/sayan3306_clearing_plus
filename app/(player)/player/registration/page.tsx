import { Badge as BadgeIcon, CalendarClock, Download, RefreshCw, ShieldCheck } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { requirePortal } from "@/lib/auth/dal"
import { registrationStatus } from "@/lib/preview/player"

const STATUS_LABEL: Record<typeof registrationStatus.membershipStatus, string> = { active: "Active", pending: "Pending", expired: "Expired" }

export default async function Page() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Registration & Renewal"
        description="Membership status, renewal date and history."
        actions={
          <>
            <PreviewBadge />
            <Button variant="outline">
              <Download data-icon="inline-start" aria-hidden /> Certificate
            </Button>
          </>
        }
      />

      <StatGrid className="xl:grid-cols-3">
        <StatCard label="Membership status" value={STATUS_LABEL[registrationStatus.membershipStatus]} icon={ShieldCheck} tone="success" note="In good standing" />
        <StatCard label="Membership tier" value={registrationStatus.membershipTier} icon={BadgeIcon} tone="muted" note="Includes video hosting" />
        <StatCard label="Renewal date" value={registrationStatus.renewalDate} icon={CalendarClock} tone="primary" note={`Member since ${registrationStatus.memberSince}`} />
      </StatGrid>

      <SplitGrid>
        <Panel title="Registration history" description="Every step of your membership." flush>
          <ul className="divide-y divide-slate-100">
            {registrationStatus.history.map((entry) => (
              <li key={entry.label} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">{entry.label}</p>
                  <p className="text-sm text-muted-foreground">{entry.date}</p>
                </div>
                <Badge variant={entry.status === "complete" ? "success" : "warning"}>{entry.status === "complete" ? "Complete" : "Pending"}</Badge>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Renewal" description="Your 2025/26 membership runs to 1 Sep 2026.">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Year elapsed</span>
            <span className="font-semibold">74%</span>
          </div>
          <Progress value={74} className="mt-2" />
          <dl className="mt-5 flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Renewal fee</dt>
              <dd className="font-medium">£49.00</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Payment method</dt>
              <dd className="font-medium">Visa ending 4242</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Auto-renew</dt>
              <dd className="font-medium">On</dd>
            </div>
          </dl>
          <Button className="mt-5 w-full">
            <RefreshCw data-icon="inline-start" aria-hidden /> Renew early
          </Button>
        </Panel>
      </SplitGrid>
    </div>
  )
}
