import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { previewThreads } from "@/lib/preview/ppm"
import { requirePortal } from "@/lib/auth/dal"

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export default async function PpmMessagesPage() {
  await requirePortal("ppm")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Placement Manager" title="Messages" description="Player, club and guardian conversations in one inbox." actions={<PreviewBadge />} />

      <Panel title="Recent conversations" flush>
        <ul className="divide-y divide-border/70 px-6">
          {previewThreads.map((thread) => (
            <li key={thread.id} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{initials(thread.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-foreground">{thread.name}</p>
                  <p className="text-sm text-muted-foreground">{thread.lastMessage}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-right">
                <Badge variant="neutral">{thread.role}</Badge>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-muted-foreground">{thread.time}</span>
                  {thread.unread ? <span className="size-2 rounded-full bg-primary" /> : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
