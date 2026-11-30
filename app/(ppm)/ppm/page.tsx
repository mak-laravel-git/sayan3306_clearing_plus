import type { Route } from "next"
import { ClipboardList, Handshake, MessageSquare, Timer } from "lucide-react"

import {
  ActivityFeed,
  DashboardSectionCard,
  PortalWelcomeBanner,
  StatCard,
  StatCardGrid,
} from "@/components/portal/portal-dashboard"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { requirePortal } from "@/lib/auth/dal"

export default async function PpmDashboardPage() {
  const user = await requirePortal("ppm")
  const firstName = user.name.split(" ")[0] ?? user.name

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="Player Placement Manager"
        title={`Morning, ${firstName}`}
        subtitle="Credibility checks, Claim decisions, Job+ CV review and safeguarding — one workspace."
        actions={
          <Link href={"/ppm/claims" as Route} className="inline-flex min-h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-cp-navy">
            Open review queue
          </Link>
        }
      />

      <StatCardGrid>
        <StatCard label="Review queue" value="4" hint="2 unassigned" icon={ClipboardList} />
        <StatCard label="My active Claims" value="4" icon={Handshake} />
        <StatCard label="Trials this week" value="3" icon={Timer} />
        <StatCard label="Messages" value="4" icon={MessageSquare} />
      </StatCardGrid>

      <DashboardSectionCard
        title="Needs your review"
        action={
          <Link href={"/ppm/claims" as Route} className="text-sm font-medium text-cp-primary hover:underline">
            View queue
          </Link>
        }
      >
        <ul className="space-y-3 text-sm">
          {[
            "Jordan Ellis ← Ashford Rovers FC · CLM-2051 · Trial invitation",
            "Noah Fischer ← SV Rheinau · CLM-2045 · Contract offer",
            "Rhys Morgan ← Harbour Town FC · CLM-2042 · Trial invitation",
          ].map((row) => (
            <li key={row} className="rounded-xl border border-border/70 px-3 py-2">
              {row}
            </li>
          ))}
        </ul>
      </DashboardSectionCard>

      <div className="grid gap-4 xl:grid-cols-2">
        <DashboardSectionCard title="Job+ tasks">
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>2 AI CV drafts to review</li>
            <li>2 employer introduction requests</li>
            <li>1 candidate eligibility check</li>
          </ul>
          <Link href={"/ppm/job-plus/cv-drafts" as Route} className="mt-4 inline-flex text-sm font-semibold text-cp-primary hover:underline">
            Open Job+ queue
          </Link>
        </DashboardSectionCard>
        <DashboardSectionCard title="Today">
          <ActivityFeed
            items={[
              { title: "Credibility review · CLM-2051", meta: "09:30", tone: "info" },
              { title: "Call with Jordan Ellis", meta: "10:30", tone: "default" },
              { title: "Trial check-in · Kai Mensah @ Bramley City", meta: "14:00", tone: "default" },
              { title: "CV review · Luca Romano", meta: "16:00", tone: "info" },
            ]}
          />
        </DashboardSectionCard>
      </div>
    </div>
  )
}
