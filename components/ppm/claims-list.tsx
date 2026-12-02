import type { Route } from "next"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TransitionLink as Link } from "@/components/transitions/transition-link"

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

/** The Claim review queue list: player/club, meta and status, with a review action. */
export function ClaimsList({
  items,
}: {
  items: { id: string; player: string; club: string; meta: string; status: string; reviewHref?: Route }[]
}) {
  return (
    <ul className="divide-y divide-border/70">
      {items.map((item) => (
        <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>{initials(item.player)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {item.id} · {item.player} ← {item.club}
              </p>
              <p className="text-sm text-muted-foreground">{item.meta}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="soft">{item.status}</Badge>
            {item.reviewHref ? (
              <Button asChild size="sm">
                <Link href={item.reviewHref}>Review</Link>
              </Button>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  )
}
