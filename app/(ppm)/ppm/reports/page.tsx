import { BarChart3, ClipboardCheck, Handshake, Trophy } from "lucide-react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid } from "@/components/portal-ui/stat-grid"
import { previewReportRows } from "@/lib/preview/ppm"
import { requirePortal } from "@/lib/auth/dal"

const icons = [ClipboardCheck, Handshake, BarChart3, Trophy]

export default async function PpmReportsPage() {
  await requirePortal("ppm")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Placement Manager" title="Reports" description="Pipeline performance across Claims, trials and placements." actions={<PreviewBadge />} />

      <StatGrid>
        {previewReportRows.map((row, i) => (
          <StatCard key={row.metric} label={row.metric} value={row.value} note={row.change} icon={icons[i]} />
        ))}
      </StatGrid>

      <Panel title="Monthly breakdown" flush>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Metric</TableHead>
              <TableHead>This month</TableHead>
              <TableHead>Change</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewReportRows.map((row) => (
              <TableRow key={row.metric}>
                <TableCell className="font-medium">{row.metric}</TableCell>
                <TableCell>{row.value}</TableCell>
                <TableCell className="text-muted-foreground">{row.change}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  )
}
