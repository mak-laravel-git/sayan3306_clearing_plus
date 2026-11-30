import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { requirePortal } from "@/lib/auth/dal"
import { previewMessages } from "@/lib/preview/club"

export default async function ClubMessagesPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Club" title="PPM Messages" description="Messages with placement managers." actions={<PreviewBadge />} />

      <Panel title="Conversations" flush>
        <ul className="divide-y divide-slate-200/80">
          {previewMessages.map((message) => (
            <li key={message.id} className="flex items-start gap-3 px-6 py-4">
              <Avatar>
                <AvatarFallback>
                  {message.from
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-medium text-slate-900">
                    {message.from} <span className="font-normal text-muted-foreground">· {message.role}</span>
                  </p>
                  <span className="shrink-0 text-xs text-muted-foreground">{message.time}</span>
                </div>
                <p className="mt-1 truncate text-sm text-muted-foreground">{message.preview}</p>
              </div>
              {message.unread ? <Badge variant="soft">New</Badge> : null}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
