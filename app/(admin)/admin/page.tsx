import {
  Building2,
  Handshake,
  Receipt,
  Users,
} from "lucide-react"

import { DashboardHome } from "@/components/admin/dashboard-home"
import {
  PortalWelcomeBanner,
  StatCard,
  StatCardGrid,
  DashboardSectionCard,
} from "@/components/portal/portal-dashboard"
import { getStatsOrNull } from "@/lib/admin/stats"
import { getCurrentUser, hasPermission } from "@/lib/auth/dal"
import { RouteReady } from "@/components/transitions/route-ready"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import type { Route } from "next"

export default async function AdminDashboardPage() {
  const user = await getCurrentUser()
  const canAudit = user !== null && hasPermission(user, "application.audit.view")
  const canMedia = user !== null && hasPermission(user, "media.manage")
  const firstName = user?.name?.split(" ")[0] ?? "Admin"

  const [audit, media] = await Promise.all([
    canAudit ? getStatsOrNull("audit") : null,
    canMedia ? getStatsOrNull("media") : null,
  ])

  return (
    <div className="flex flex-col gap-6">
      <RouteReady />
      <PortalWelcomeBanner
        eyebrow="Platform Admin · KPI Overview"
        title={`Good afternoon, ${firstName}`}
        subtitle="Players, clubs, claims, Job+ hires and revenue — the operating picture for Clearing+ HQ."
      />

      <StatCardGrid>
        <StatCard label="Registered players" value="2,346" hint="▲ 9.6% vs prior" icon={Users} />
        <StatCard label="Verified clubs" value="148" hint="▲ 12 new" icon={Building2} />
        <StatCard label="Active Claims" value="63" hint="9 awaiting PPM review" icon={Handshake} />
        <StatCard label="Revenue (12 months)" value="£218k" hint="Clearing+ + Job+" icon={Receipt} />
      </StatCardGrid>

      <DashboardSectionCard title="Action queue">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { href: "/admin/player-registrations", label: "Player verifications", value: "18" },
            { href: "/admin/guardian-links", label: "Guardian consents pending", value: "3" },
            { href: "/admin/clubs", label: "Club verifications", value: "2" },
            { href: "/admin/employers", label: "Employer verifications", value: "2" },
            { href: "/admin/video-moderation", label: "Videos to moderate", value: "7" },
            { href: "/admin/safeguarding", label: "Open safeguarding cases", value: "1" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href as Route}
              className="flex items-center justify-between rounded-xl border border-border/70 px-4 py-3 text-sm hover:bg-muted/50"
            >
              <span>{item.label}</span>
              <span className="font-display text-lg font-bold text-cp-primary">{item.value}</span>
            </Link>
          ))}
        </div>
      </DashboardSectionCard>

      <DashboardHome user={user ?? undefined} stats={{ audit, media, personal: null }} />
    </div>
  )
}
