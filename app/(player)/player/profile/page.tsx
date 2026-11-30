import { Activity, Eye, Goal, ShieldCheck } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid"
import { StatCard } from "@/components/portal-ui/stat-card"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { playerProfile } from "@/lib/preview/player"

export default async function Page() {
  await requirePortal("player")

  const profile = playerProfile

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="My Football Profile"
        description="Career history, positions and profile photo."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Appearances" value={profile.stats.appearances} icon={Activity} note="This season" tone="muted" />
        <StatCard label="Goals" value={profile.stats.goals} icon={Goal} note="This season" tone="success" />
        <StatCard label="Assists" value={profile.stats.assists} note="This season" tone="muted" />
        <StatCard
          label="Profile views"
          value={profile.stats.profileViews}
          icon={Eye}
          note="▲ 24% vs last month"
          tone="primary"
          trend={profile.stats.trend}
        />
      </StatGrid>

      <SplitGrid>
        <Panel title="Player details" description="Visible to verified clubs once your profile is published.">
          <dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            {[
              ["Position", profile.position],
              ["Secondary position", profile.secondaryPosition],
              ["Preferred foot", profile.preferredFoot],
              ["Height", profile.height],
              ["Weight", profile.weight],
              ["Date of birth", profile.dateOfBirth],
              ["Nationality", profile.nationality],
              ["Current club", profile.currentClub],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 border-t border-slate-100 pt-4 text-sm leading-6 text-muted-foreground">{profile.bio}</p>
        </Panel>

        <Panel title="Verification" action={<ShieldCheck className="size-4 text-success" />}>
          <p className="text-sm leading-6 text-muted-foreground">
            Your identity and academy history have been verified. Clubs can see a verified badge on your profile.
          </p>
          <Badge variant="success" className="mt-4">
            Profile verified
          </Badge>
        </Panel>
      </SplitGrid>

      <Panel title="Club history" flush>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th className="px-6 py-3 font-medium">Club</th>
                <th className="px-6 py-3 font-medium">Level</th>
                <th className="px-6 py-3 font-medium">From</th>
                <th className="px-6 py-3 font-medium">To</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {profile.clubHistory.map((entry) => (
                <tr key={entry.club}>
                  <td className="px-6 py-3 font-medium text-foreground">{entry.club}</td>
                  <td className="px-6 py-3 text-muted-foreground">{entry.level}</td>
                  <td className="px-6 py-3 text-muted-foreground">{entry.from}</td>
                  <td className="px-6 py-3 text-muted-foreground">{entry.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel title="Academy history">
        <ul className="flex flex-col gap-4">
          {profile.academyHistory.map((entry) => (
            <li key={entry.academy} className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
              <div>
                <p className="text-sm font-semibold text-foreground">{entry.academy}</p>
                <p className="text-sm text-muted-foreground">{entry.note}</p>
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                {entry.from} – {entry.to}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
