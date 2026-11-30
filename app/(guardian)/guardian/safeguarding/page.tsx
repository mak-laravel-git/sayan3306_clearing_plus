import { PortalWelcomeBanner, DashboardSectionCard } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner eyebrow="Guardian" title="Report a Concern" subtitle="Raise a safeguarding concern." />
      <DashboardSectionCard title="Report a Concern">
        <p className="text-sm text-muted-foreground">
          Workspace screen ready for live data. Layout follows the Clearing+ portal design system.
        </p>
      </DashboardSectionCard>
    </div>
  )
}
