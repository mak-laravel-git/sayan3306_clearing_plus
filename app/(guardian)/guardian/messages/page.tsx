import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { ppmConversations } from "@/lib/preview/guardian"
import { requirePortal } from "@/lib/auth/dal"

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <WelcomeBanner eyebrow="Guardian" title="PPM Conversations" description="Talk with the assigned PPM." />

      <Panel title="PPM Conversations" action={<PreviewBadge />} flush>
        <ul className="divide-y divide-slate-200/80">
          {ppmConversations.map((conversation) => (
            <li key={conversation.id} className="flex items-center gap-3 px-6 py-4">
              <Avatar>
                <AvatarFallback>{initials(conversation.name)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-foreground">{conversation.name}</p>
                  <span className="text-xs text-muted-foreground">{conversation.role}</span>
                  {conversation.unread ? <Badge variant="soft">Unread</Badge> : null}
                </div>
                <p className="truncate text-sm text-muted-foreground">{conversation.lastMessage}</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{conversation.updatedAt}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
