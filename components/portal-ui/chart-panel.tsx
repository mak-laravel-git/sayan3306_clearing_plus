"use client"

import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, XAxis } from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Panel } from "@/components/portal-ui/panel"

/** A trend line (left, 2/3 width) for use inside a `SplitGrid`-style layout. */
export function TrendChartPanel({
  title,
  description,
  data,
  config,
  dataKey,
  xKey = "label",
}: {
  title: string
  description?: string
  data: Record<string, string | number>[]
  config: ChartConfig
  dataKey: string
  xKey?: string
}) {
  return (
    <Panel title={title} description={description}>
      <ChartContainer config={config} className="h-64 w-full">
        <AreaChart data={data} margin={{ left: 0, right: 12, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="fill-trend" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.35} />
              <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey={xKey} tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
          <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
          <Area dataKey={dataKey} type="monotone" stroke="var(--primary)" strokeWidth={2} fill="url(#fill-trend)" />
        </AreaChart>
      </ChartContainer>
    </Panel>
  )
}

/** A donut breakdown (right, 1/3 width) for use inside a `SplitGrid`-style layout. */
export function DonutChartPanel({
  title,
  description,
  data,
  config,
  dataKey,
  nameKey = "label",
}: {
  title: string
  description?: string
  data: Record<string, string | number>[]
  config: ChartConfig
  dataKey: string
  nameKey?: string
}) {
  const colors = ["var(--primary)", "var(--secondary)", "var(--success)", "var(--mist)", "#8CA2BC"]

  return (
    <Panel title={title} description={description}>
      <ChartContainer config={config} className="mx-auto aspect-square h-64">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
          <Pie data={data} dataKey={dataKey} nameKey={nameKey} innerRadius={56} outerRadius={88} strokeWidth={4}>
            {data.map((entry, index) => (
              <Cell key={String(entry[nameKey])} fill={colors[index % colors.length]} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
        {data.map((entry, index) => (
          <li key={String(entry[nameKey])} className="flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
            {String(entry[nameKey])}
          </li>
        ))}
      </ul>
    </Panel>
  )
}
