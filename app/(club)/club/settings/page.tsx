import { PortalWelcomeBanner, DashboardSectionCard } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner eyebrow="Club" title="Settings" subtitle="Club workspace preferences." />
      <DashboardSectionCard title="Settings">
        <p className="text-sm text-muted-foreground">
          Workspace screen ready for live data. Layout follows the Clearing+ portal design system.
        </p>
      </DashboardSectionCard>
    </div>
  )
}
