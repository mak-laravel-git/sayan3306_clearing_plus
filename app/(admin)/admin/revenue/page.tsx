import { Receipt } from "lucide-react"

import { DonutChartPanel, TrendChartPanel } from "@/components/portal-ui/chart-panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid"
import { StatCard } from "@/components/portal-ui/stat-card"
import type { ChartConfig } from "@/components/ui/chart"
import { requirePortal } from "@/lib/auth/dal"
import { revenueMixSample, revenueTrendSample } from "@/lib/preview/admin"

const trendConfig = { revenue: { label: "Revenue", color: "var(--primary)" } } satisfies ChartConfig
const mixConfig = Object.fromEntries(revenueMixSample.map((row) => [row.label, { label: row.label }])) satisfies ChartConfig

export default async function Page() {
  await requirePortal("admin")
  const trend = revenueTrendSample.map((row) => ({ label: row.month, revenue: row.clearingPlus + row.jobPlus }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Revenue Reports" description="Clearing+ and Job+ revenue mix, month on month." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Revenue (12 months)" value="£218k" note="▲ 11% vs prior" icon={Receipt} />
        <StatCard label="This month" value="£27,500" note="▲ 8.9%" tone="success" />
        <StatCard label="Clearing+ share" value="73%" tone="muted" />
        <StatCard label="Job+ share" value="27%" tone="muted" />
      </StatGrid>

      <SplitGrid>
        <TrendChartPanel title="Monthly revenue" description="Clearing+ and Job+ combined" data={trend} config={trendConfig} dataKey="revenue" xKey="label" />
        <DonutChartPanel title="Revenue mix" description="Share by source" data={revenueMixSample} config={mixConfig} dataKey="value" nameKey="label" />
      </SplitGrid>
    </div>
  )
}
