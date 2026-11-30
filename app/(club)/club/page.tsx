import type { Route } from "next"
import { BadgeCheck, Handshake, Search, Users } from "lucide-react"
import Image from "next/image"

import {
  ActivityFeed,
  DashboardSectionCard,
  PortalWelcomeBanner,
  StatCard,
  StatCardGrid,
} from "@/components/portal/portal-dashboard"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { peoplePortraits } from "@/content/images"
import { requirePortal } from "@/lib/auth/dal"

export default async function ClubDashboardPage() {
  const user = await requirePortal("club")
  const firstName = user.name.split(" ")[0] ?? user.name

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="Club · Overview"
        title={`Welcome, ${firstName}`}
        subtitle="Founding Club · Verified · Search consented players and submit Claims through your PPM."
        actions={
          <>
            <Link href={"/club/search" as Route} className="inline-flex min-h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-cp-navy">
              Find players
            </Link>
            <Link href={"/club/claims" as Route} className="inline-flex min-h-10 items-center rounded-full border border-white/40 px-5 text-sm font-semibold text-white hover:bg-white/10">
              New Claim
            </Link>
          </>
        }
      />

      <StatCardGrid>
        <StatCard label="Active Claims" value="3" icon={Handshake} />
        <StatCard label="Shortlisted players" value="3" hint="▲ 2 this week" icon={Users} />
        <StatCard label="Trials scheduled" value="1" hint="Next: 19 Mar 2026" icon={Search} />
        <StatCard label="Founding credit" value="£100" hint="Claim credit · check membership" icon={BadgeCheck} />
      </StatCardGrid>

      <div className="grid gap-4 xl:grid-cols-2">
        <DashboardSectionCard
          title="New verified players for you"
          action={
            <Link href={"/club/search" as Route} className="text-sm font-medium text-cp-primary hover:underline">
              View all
            </Link>
          }
        >
          <ul className="space-y-3 text-sm">
            {[
              { label: "Kai Mensah · 18 · England", portrait: peoplePortraits.kaiMensah },
              { label: "Theo Asante · 19 · England", portrait: peoplePortraits.theoAsante },
              { label: "Noah Fischer · 20 · Germany", portrait: peoplePortraits.noahFischer },
            ].map((row) => (
              <li key={row.label} className="flex items-center gap-3 rounded-xl border border-border/70 px-3 py-2">
                <Image src={row.portrait} alt="" width={36} height={36} className="size-9 rounded-full object-cover" />
                <span>{row.label}</span>
              </li>
            ))}
          </ul>
        </DashboardSectionCard>
        <DashboardSectionCard title="Claims by stage">
          <ul className="space-y-2 text-sm">
            {[
              ["Submitted", 0],
              ["PPM Review", 1],
              ["Approved", 1],
              ["Player Discussion", 1],
              ["Trial", 1],
              ["Placement", 0],
            ].map(([label, n]) => (
              <li key={String(label)} className="flex justify-between rounded-lg bg-muted/60 px-3 py-2">
                <span>{label}</span>
                <span className="font-semibold">{n}</span>
              </li>
            ))}
          </ul>
        </DashboardSectionCard>
      </div>

      <DashboardSectionCard title="Recent activity">
        <ActivityFeed
          items={[
            { title: "CLM-2051 submitted for Jordan Ellis", meta: "10 Mar 2026", tone: "info" },
            { title: "CLM-2050 approved — Claim Fee invoiced", meta: "05 Mar 2026", tone: "success" },
            { title: "Trial confirmed: Oskar Lindqvist", meta: "21 Feb 2026", tone: "default" },
          ]}
        />
      </DashboardSectionCard>
    </div>
  )
}
