import { PpmNotificationsScreen } from "@/components/ppm/ppm-lists"
import { requirePortal } from "@/lib/auth/dal"
import { ppmNotificationsSample } from "@/lib/preview/ppm"

export default async function Page() {
  await requirePortal("ppm")

  return <PpmNotificationsScreen rows={ppmNotificationsSample} />
}
