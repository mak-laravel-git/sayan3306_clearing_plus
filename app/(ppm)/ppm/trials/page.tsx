import { PpmTrialsScreen } from "@/components/ppm/ppm-lists"
import { requirePortal } from "@/lib/auth/dal"
import { ppmTrialsSample } from "@/lib/preview/ppm"

export default async function Page() {
  await requirePortal("ppm")

  return <PpmTrialsScreen rows={ppmTrialsSample} />
}
