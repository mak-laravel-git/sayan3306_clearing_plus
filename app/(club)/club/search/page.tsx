import { Search as SearchIcon } from "lucide-react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { requirePortal } from "@/lib/auth/dal"
import { previewPlayers } from "@/lib/preview/club"

export default async function ClubSearchPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club · Player Search"
        title="Player Search"
        description="Verified, consented profiles only. Submit a Claim to involve the PPM — contact details stay hidden."
        actions={<PreviewBadge />}
      />

      <Panel title="Matching midfield & wide players, 18–21">
        <div className="mb-4 flex flex-wrap gap-2">
          <Input className="min-w-[14rem] flex-1 rounded-lg" placeholder="Search players…" aria-label="Search players" />
          <Button variant="secondary">
            <SearchIcon data-icon="inline-start" aria-hidden />
            Filter
          </Button>
        </div>
        <ul className="grid gap-3 md:grid-cols-2">
          {previewPlayers.map((player) => (
            <li key={player.id} className="rounded-xl border border-slate-200/80 p-4">
              <div className="flex items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback>{player.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-slate-900">{player.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {player.age} · {player.nation} · {player.foot} · {player.positions}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" size="sm">
                  Shortlist
                </Button>
                <Button size="sm">Submit Claim</Button>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
