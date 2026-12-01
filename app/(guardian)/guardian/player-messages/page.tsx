import { MessageSquare } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { requirePortal } from "@/lib/auth/dal"

const ppmThread = [
  { from: "PPM · Sarah Okafor", text: "Hi — Ashford Rovers have submitted a Claim. I’ve completed credibility checks.", time: "Today 09:42" },
  { from: "Jordan Ellis", text: "Thanks — happy to hear more about the trial dates.", time: "Today 10:05" },
]

const clubThread = [
  { from: "Ashford Rovers FC", text: "We can host a two-day trial next week.", time: "Yesterday" },
  { from: "Jordan Ellis", text: "Understood — I’ll confirm with my guardian and PPM.", time: "Yesterday" },
]

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Guardian"
        title="Player's messages (read-only)"
        description="You can see what your child sees. There is no reply box on this screen."
        actions={<PreviewBadge />}
      />

      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
        Read-only — you can see what your child sees.
      </div>

      <Tabs defaultValue="ppm">
        <TabsList>
          <TabsTrigger value="ppm">
            <MessageSquare /> Player ↔ PPM thread
          </TabsTrigger>
          <TabsTrigger value="club">Approved club threads</TabsTrigger>
        </TabsList>
        <TabsContent value="ppm" className="mt-4">
          <Panel title="Player ↔ PPM" description="Read-only copy of the linked player’s PPM conversation." flush>
            <ul className="divide-y">
              {ppmThread.map((message) => (
                <li key={message.time + message.text} className="px-6 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold">{message.from}</p>
                    <Badge variant="neutral">{message.time}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{message.text}</p>
                </li>
              ))}
            </ul>
          </Panel>
        </TabsContent>
        <TabsContent value="club" className="mt-4">
          <Panel title="Approved club thread · Ashford Rovers FC" description="Monitored Claim-specific channel (read-only)." flush>
            <ul className="divide-y">
              {clubThread.map((message) => (
                <li key={message.time + message.text} className="px-6 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold">{message.from}</p>
                    <Badge variant="neutral">{message.time}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{message.text}</p>
                </li>
              ))}
            </ul>
          </Panel>
        </TabsContent>
      </Tabs>
    </div>
  )
}
