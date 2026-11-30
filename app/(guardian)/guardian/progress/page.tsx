import { PortalWelcomeBanner, DashboardSectionCard } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner eyebrow="Guardian" title="Player Progress" subtitle="Follow linked player activity." />
      <DashboardSectionCard title="Player Progress">
        <p className="text-sm text-muted-foreground">
          Workspace screen ready for live data. Layout follows the Clearing+ portal design system.
        </p>
      </DashboardSectionCard>
    </div>
  )
}
