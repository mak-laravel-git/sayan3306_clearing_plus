import { PpmSafeguardingScreen } from "@/components/ppm/ppm-lists"
import { requirePermission } from "@/lib/auth/dal"
import { ppmSafeguardingSample } from "@/lib/preview/ppm"

export default async function Page() {
  await requirePermission("safeguarding.manage", "ppm")

  return <PpmSafeguardingScreen rows={ppmSafeguardingSample} />
}
