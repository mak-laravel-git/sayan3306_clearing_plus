import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { requirePortal } from "@/lib/auth/dal"
import { ppmMessages } from "@/lib/preview/player"

export default async function Page() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="PPM Messages"
        description="Secure messages with your placement manager. Clubs never contact you directly."
        actions={<PreviewBadge />}
      />

      <Panel title="Conversations" flush>
        <ul className="divide-y divide-slate-100">
          {ppmMessages.map((message) => (
            <li key={message.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div className="flex items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback>{message.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{message.ppmName}</p>
                    {message.unread ? <Badge variant="soft">New</Badge> : null}
                  </div>
                  <p className="max-w-md truncate text-sm text-muted-foreground">{message.preview}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                <Button size="sm" variant="outline">
                  View
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
