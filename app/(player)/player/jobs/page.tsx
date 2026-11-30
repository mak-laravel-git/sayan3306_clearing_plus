import type { Route } from "next"

import { DashboardSectionCard, PortalWelcomeBanner } from "@/components/portal/portal-dashboard"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { requirePortal } from "@/lib/auth/dal"

const jobs = [
  {
    title: "Operations Coordinator",
    employer: "Meridian Logistics",
    location: "Manchester",
    note: "Ask your JPM about this role — no direct apply.",
  },
  {
    title: "Warehouse Team Leader",
    employer: "Northline Fulfilment",
    location: "Birmingham",
    note: "Shift leadership · former academy profiles preferred.",
  },
]

export default async function PlayerJobsPage() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="Player · Available Jobs"
        title="Available Jobs (Job+)"
        subtitle="Opted-in Clearing+ players can explore roles here. Use Ask my JPM — never a public 1-click apply."
        actions={
          <Link href={"/player/job-plus" as Route} className="inline-flex min-h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-cp-navy">
            Job+ Careers
          </Link>
        }
      />

      <DashboardSectionCard title="Open roles">
        <ul className="space-y-4">
          {jobs.map((job) => (
            <li key={job.title} className="rounded-2xl border border-border/70 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{job.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {job.employer} · {job.location}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{job.note}</p>
                </div>
                <Link
                  href={"/player/messages" as Route}
                  className="inline-flex min-h-9 items-center rounded-full bg-cp-primary px-4 text-xs font-semibold text-white"
                >
                  Ask my JPM
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </DashboardSectionCard>
    </div>
  )
}
