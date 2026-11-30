import type { Route } from "next"
import { Handshake, MessageSquare, ShieldCheck, UserRound } from "lucide-react"
import Image from "next/image"

import { Panel } from "@/components/portal-ui/panel"
import { StatCard } from "@/components/portal-ui/stat-card"
import { StatGrid, SplitGrid } from "@/components/portal-ui/stat-grid"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { Button } from "@/components/ui/button"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { peoplePortraits } from "@/content/images"
import { requirePortal } from "@/lib/auth/dal"

export default async function GuardianDashboardPage() {
  const user = await requirePortal("guardian")
  const firstName = user.name.split(" ")[0] ?? user.name

  return (
    <div className="flex flex-col gap-6">
      <WelcomeBanner
        eyebrow="Guardian workspace"
        title={`Hello, ${firstName}`}
        description="Stay on top of consent, claims and PPM conversations for your linked player."
        actions={
          <>
            <Button asChild variant="pill-light" size="pill">
              <Link href={"/guardian/consent" as Route}>Manage consent</Link>
            </Button>
            <Button asChild variant="pill-outline" size="pill">
              <Link href={"/guardian/messages" as Route}>Message PPM</Link>
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard label="Linked player" value="1" icon={UserRound} />
        <StatCard label="Active claims" value="2" icon={Handshake} />
        <StatCard label="Your consent" value="Approved" icon={ShieldCheck} tone="success" />
        <StatCard label="Unread messages" value="1" icon={MessageSquare} />
      </StatGrid>

      <SplitGrid>
        <Panel title="Linked player">
          <div className="flex items-center gap-3">
            <Image
              src={peoplePortraits.jordanEllis}
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-foreground">Jordan Ellis (17)</p>
              <p className="text-sm text-muted-foreground">Striker · Redbank Town Academy · In discussions</p>
            </div>
          </div>
          <Link href={"/guardian/progress" as Route} className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline">
            View progress
          </Link>
        </Panel>
        <Panel title="What's happening next">
          <p className="text-sm text-muted-foreground">
            CLM-2043 · Castleton Athletic · Scholarship — family call with PPM Thursday 6:00pm.
          </p>
          <Link href={"/guardian/claims" as Route} className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline">
            Open claim notifications
          </Link>
        </Panel>
      </SplitGrid>

      <Panel title="Recent activity" flush>
        <ul className="divide-y divide-slate-200/80">
          {[
            { title: "Consent reconfirmed for profile visibility", meta: "Today", tone: "success" as const },
            { title: "New claim notification", meta: "Castleton Athletic · scholarship", tone: "info" as const },
            { title: "PPM message received", meta: "Priya Nair · yesterday", tone: "default" as const },
          ].map((item) => (
            <li key={item.title} className="flex items-center justify-between gap-4 px-6 py-3 text-sm">
              <span className="flex items-center gap-2">
                <span
                  className={
                    item.tone === "success"
                      ? "size-1.5 rounded-full bg-success"
                      : item.tone === "info"
                        ? "size-1.5 rounded-full bg-primary"
                        : "size-1.5 rounded-full bg-slate-400"
                  }
                />
                {item.title}
              </span>
              <span className="shrink-0 text-muted-foreground">{item.meta}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
