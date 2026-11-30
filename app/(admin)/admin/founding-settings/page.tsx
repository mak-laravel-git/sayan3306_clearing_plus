import { PortalWelcomeBanner, DashboardSectionCard } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("admin")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner eyebrow="Platform Admin" title="Founding Club Settings" subtitle="Deadlines and founding benefits." />
      <DashboardSectionCard title="Founding Club Settings">
        <p className="text-sm text-muted-foreground">
          Workspace screen ready for live data. Layout follows the Clearing+ portal design system.
        </p>
      </DashboardSectionCard>
    </div>
  )
}
