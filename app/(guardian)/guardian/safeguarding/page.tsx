import { Panel } from "@/components/portal-ui/panel"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { requirePortal } from "@/lib/auth/dal"
import { SafeguardingForm } from "@/components/guardian/safeguarding-form"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <div className="flex flex-col gap-6">
      <WelcomeBanner eyebrow="Guardian" title="Report a Concern" description="Raise a safeguarding concern." />

      <Panel title="Report a Concern" description="Tell us what happened. Include names and dates if you can.">
        <SafeguardingForm />
      </Panel>
    </div>
  )
}
