import { PpmSafeguardingScreen } from "@/components/ppm/ppm-lists"
import { requirePortal } from "@/lib/auth/dal"
import { ppmSafeguardingSample } from "@/lib/preview/ppm"

export default async function Page() {
  await requirePortal("ppm")

  return <PpmSafeguardingScreen rows={ppmSafeguardingSample} />
}
