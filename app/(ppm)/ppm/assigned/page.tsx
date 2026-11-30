import { PortalWelcomeBanner, DashboardSectionCard } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("ppm")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner eyebrow="Placement Manager" title="Assigned Claims" subtitle="Claims assigned to you." />
      <DashboardSectionCard title="Assigned Claims">
        <p className="text-sm text-muted-foreground">
          Workspace screen ready for live data. Layout follows the Clearing+ portal design system.
        </p>
      </DashboardSectionCard>
    </div>
  )
}
