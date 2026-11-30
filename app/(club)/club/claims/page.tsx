import { Handshake } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { StatCard } from "@/components/portal-ui/stat-card"
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requirePortal } from "@/lib/auth/dal"
import { claimsByStage, previewClaims } from "@/lib/preview/club"

export default async function ClubClaimsPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Club" title="My Claims" description="Submitted claims and stages." actions={<PreviewBadge />} />

      <StatGrid>
        <StatCard label="Total Claims" value={previewClaims.length} icon={Handshake} />
        <StatCard label="In PPM review" value={claimsByStage.find((s) => s.stage === "PPM Review")?.count ?? 0} tone="muted" />
        <StatCard label="Approved" value={claimsByStage.find((s) => s.stage === "Approved")?.count ?? 0} tone="success" />
        <StatCard label="Placed" value={claimsByStage.find((s) => s.stage === "Placement")?.count ?? 0} tone="muted" />
      </StatGrid>

      <SplitGrid>
        <Panel title="Claims" flush>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Claim</TableHead>
                <TableHead>Player</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Updated</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {previewClaims.map((claim) => (
                <TableRow key={claim.id}>
                  <TableCell className="font-medium">{claim.id}</TableCell>
                  <TableCell>{claim.player}</TableCell>
                  <TableCell>
                    <Badge variant="soft">{claim.stage}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{claim.updated}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Panel>
        <Panel title="Claims by stage">
          <ul className="space-y-2 text-sm">
            {claimsByStage.map((row) => (
              <li key={row.stage} className="flex justify-between rounded-lg bg-muted/60 px-3 py-2">
                <span>{row.stage}</span>
                <span className="font-semibold">{row.count}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>
    </div>
  )
}
