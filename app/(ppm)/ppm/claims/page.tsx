import { PortalWelcomeBanner, DashboardSectionCard } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("ppm")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner eyebrow="Placement Manager" title="Claim Review Queue" subtitle="Credibility checks before player contact." />
      <DashboardSectionCard title="Claim Review Queue">
        <p className="text-sm text-muted-foreground">
          Workspace screen ready for live data. Layout follows the Clearing+ portal design system.
        </p>
      </DashboardSectionCard>
    </div>
  )
}
