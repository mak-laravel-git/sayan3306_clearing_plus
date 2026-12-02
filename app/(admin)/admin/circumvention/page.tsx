import { SafeguardingQueue } from "@/components/admin/queues"
import { RouteReady } from "@/components/transitions/route-ready"
import { adminSafeguarding } from "@/lib/account/api"
import { requirePermission } from "@/lib/auth/dal"

export default async function Page() {
  await requirePermission("safeguarding.manage", "admin")
  const reports = await adminSafeguarding("circumvention")

  return (
    <>
      <RouteReady />
      <SafeguardingQueue reports={reports} title="Circumvention Cases" />
    </>
  )
}
