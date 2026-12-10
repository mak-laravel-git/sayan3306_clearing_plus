import { Receipt } from "lucide-react"

import { DonutChartPanel, TrendChartPanel } from "@/components/portal-ui/chart-panel"
import { PageHeader } from "@/components/portal-ui/page-header"
import { StatCard } from "@/components/portal-ui/stat-card"
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid"
import type { ChartConfig } from "@/components/ui/chart"
import { gbp, getRevenue } from "@/lib/admin/finance"
import { requirePermission } from "@/lib/auth/dal"

const trendConfig = { revenue: { label: "Revenue (£)", color: "var(--primary)" } } satisfies ChartConfig

export default async function Page() {
  await requirePermission("registrations.review", "admin")
  const data = await getRevenue()

  const trend = data.trend.map((row) => ({ label: row.month, revenue: row.total_minor / 100 }))
  const mix = data.mix.map((row) => ({ label: row.label, value: row.value_minor / 100 }))
  const mixConfig = Object.fromEntries(data.mix.map((row) => [row.label, { label: row.label }])) satisfies ChartConfig
  const [first, second, third] = data.mix

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Revenue Reports" description="Money received over the last 12 months, by source." />

      <StatGrid>
        <StatCard label="Revenue (12 months)" value={gbp(data.total_12_months_minor)} icon={Receipt} />
        <StatCard label="This month" value={gbp(data.this_month_minor)} tone="success" />
        <StatCard label={first.label} value={gbp(first.value_minor)} tone="muted" />
        <StatCard label={`${second.label} and ${third.label.toLowerCase()}`} value={gbp(second.value_minor + third.value_minor)} tone="muted" />
      </StatGrid>

      <SplitGrid>
        <TrendChartPanel title="Monthly revenue" description="All sources, in pounds" data={trend} config={trendConfig} dataKey="revenue" xKey="label" />
        <DonutChartPanel title="Revenue mix" description="Share by source" data={mix} config={mixConfig} dataKey="value" nameKey="label" />
      </SplitGrid>
    </div>
  )
}
