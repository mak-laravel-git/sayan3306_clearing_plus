import { DashboardSectionCard, PortalWelcomeBanner } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

export default async function GuardianConsentPage() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="Guardian · Consent"
        title="Guardian Consent"
        subtitle="Approve what verified clubs can see. Under-18 visibility and Job+ opt-in always need your say."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <DashboardSectionCard title="Football profile visibility">
          <p className="text-sm text-muted-foreground">
            Name, photo and career profile for verified clubs after platform checks.
          </p>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3 text-sm">
            <span>Status</span>
            <span className="font-semibold text-emerald-600">Approved</span>
          </div>
          <button type="button" className="mt-4 rounded-full border px-4 py-2 text-sm font-medium">
            Review permissions
          </button>
        </DashboardSectionCard>

        <DashboardSectionCard title="Job+ career pathway">
          <p className="text-sm text-muted-foreground">
            Separate consent for non-football careers. Employers never see under-18 photos.
          </p>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3 text-sm">
            <span>Status</span>
            <span className="font-semibold text-amber-600">Action needed</span>
          </div>
          <button type="button" className="mt-4 rounded-full bg-cp-primary px-4 py-2 text-sm font-semibold text-white">
            Review Job+ consent
          </button>
        </DashboardSectionCard>
      </div>
    </div>
  )
}
