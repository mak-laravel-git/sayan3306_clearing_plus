import type { Route } from "next"
import { ClipboardList, Handshake, MessageSquare, Timer } from "lucide-react"

import { ClaimsList } from "@/components/ppm/claims-list"
import { Button } from "@/components/ui/button"
import { Panel } from "@/components/portal-ui/panel"
import { StatCard } from "@/components/portal-ui/stat-card"
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { requirePortal } from "@/lib/auth/dal"

export default async function PpmDashboardPage() {
  const user = await requirePortal("ppm")
  const firstName = user.name.split(" ")[0] ?? user.name

  return (
    <div className="flex flex-col gap-6">
      <WelcomeBanner
        eyebrow="Player Placement Manager"
        title={`Morning, ${firstName}`}
        description="Credibility checks, Claim decisions, Job+ CV review and safeguarding — one workspace."
        actions={
          <Button asChild variant="pill-light" size="pill">
            <Link href={"/ppm/claims" as Route}>Open review queue</Link>
          </Button>
        }
      />

      <StatGrid>
        <StatCard label="Review queue" value="4" note="2 unassigned" icon={ClipboardList} />
        <StatCard label="My active Claims" value="4" icon={Handshake} />
        <StatCard label="Trials this week" value="3" icon={Timer} />
        <StatCard label="Messages" value="4" icon={MessageSquare} />
      </StatGrid>

      <Panel
        title="Needs your review"
        action={
          <Link href={"/ppm/claims" as Route} className="text-sm font-medium text-primary hover:underline">
            View queue
          </Link>
        }
      >
        <ClaimsList
          items={[
            { id: "CLM-2051", player: "Jordan Ellis", club: "Ashford Rovers FC", meta: "Trial invitation", status: "PPM Review" },
            { id: "CLM-2045", player: "Noah Fischer", club: "SV Rheinau", meta: "Contract offer", status: "PPM Review" },
            { id: "CLM-2042", player: "Kai Mensah", club: "Harbour Town FC", meta: "Trial invitation", status: "PPM Review" },
          ]}
        />
      </Panel>

      <SplitGrid>
        <Panel title="Job+ tasks">
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>2 AI CV drafts to review</li>
            <li>2 employer introduction requests</li>
            <li>1 candidate eligibility check</li>
          </ul>
          <Link href={"/ppm/job-plus/cv-drafts" as Route} className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline">
            Open Job+ queue
          </Link>
        </Panel>
        <Panel title="Today">
          <ul className="space-y-4 text-sm">
            {[
              { title: "Credibility review · CLM-2051", meta: "09:30" },
              { title: "Call with Jordan Ellis", meta: "10:30" },
              { title: "Trial check-in · Kai Mensah @ Bramley City", meta: "14:00" },
              { title: "CV review · Luca Romano", meta: "16:00" },
            ].map((row) => (
              <li key={row.title} className="flex gap-3">
                <span className="mt-1 size-2.5 shrink-0 rounded-full bg-primary" />
                <div>
                  <p className="font-medium text-foreground">{row.title}</p>
                  <p className="text-xs text-muted-foreground">{row.meta}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>
    </div>
  )
}
