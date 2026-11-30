import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { requirePortal } from "@/lib/auth/dal"
import { previewStaffDirectory } from "@/lib/preview/club"

export default async function ClubStaffPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Club" title="Staff Management" description="Club Users and permissions, beyond the Team list." actions={<PreviewBadge />} />

      <Panel title="Staff directory" description="Departmental contacts, separate from platform login access." flush>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Person</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewStaffDirectory.map((person) => (
              <TableRow key={person.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar size="sm">
                      <AvatarFallback>{person.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{person.name}</div>
                      <div className="text-xs text-muted-foreground">{person.role}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{person.department}</TableCell>
                <TableCell>
                  <Badge variant={person.status === "Active" ? "success" : "neutral"}>{person.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </div>
  )
}
