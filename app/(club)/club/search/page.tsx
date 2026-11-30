import { PortalWelcomeBanner, DashboardSectionCard } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner eyebrow="Club" title="Player Search" subtitle="Find verified, consented players." />
      <DashboardSectionCard title="Player Search">
        <p className="text-sm text-muted-foreground">
          Workspace screen ready for live data. Layout follows the Clearing+ portal design system.
        </p>
      </DashboardSectionCard>
    </div>
  )
}
