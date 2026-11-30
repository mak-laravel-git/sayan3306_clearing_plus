import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requirePortal } from "@/lib/auth/dal"
import { previewMembershipRows } from "@/lib/preview/club"

export default async function ClubMembershipPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Club" title="Club Membership" description="Licence, founding benefits and credits." actions={<PreviewBadge />} />

      <Panel title="Membership" flush>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewMembershipRows.map((row) => (
              <TableRow key={row.item}>
                <TableCell className="font-medium">{row.item}</TableCell>
                <TableCell>
                  <Badge variant="soft">{row.status}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{row.updated}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  )
}
