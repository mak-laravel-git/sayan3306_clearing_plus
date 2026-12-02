import { PpmClaimsScreen } from "@/components/ppm/ppm-lists"
import { requirePortal } from "@/lib/auth/dal"
import { ppmClaimsSample } from "@/lib/preview/ppm"

export default async function Page() {
  await requirePortal("ppm")

  return <PpmClaimsScreen rows={ppmClaimsSample} mine />
}
