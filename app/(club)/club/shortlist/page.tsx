import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requirePortal } from "@/lib/auth/dal"
import { previewShortlist } from "@/lib/preview/club"

export default async function ClubShortlistPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Club" title="Shortlisted Players" description="Players your club is tracking." actions={<PreviewBadge />} />

      <Panel title="Shortlist" flush>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Player</TableHead>
              <TableHead>Position</TableHead>
              <TableHead>Added</TableHead>
              <TableHead>Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewShortlist.map((player) => (
              <TableRow key={player.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>{player.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{player.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {player.age} · {player.nation}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{player.positions}</TableCell>
                <TableCell className="text-muted-foreground">{player.addedOn}</TableCell>
                <TableCell className="text-muted-foreground">{player.note}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  )
}
