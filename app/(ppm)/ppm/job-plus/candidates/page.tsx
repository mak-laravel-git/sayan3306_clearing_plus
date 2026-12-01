import { PpmCandidatesScreen } from "@/components/ppm/ppm-lists"
import { requirePortal } from "@/lib/auth/dal"
import { ppmCandidatesSample } from "@/lib/preview/ppm"

export default async function Page() {
  await requirePortal("ppm")

  return <PpmCandidatesScreen rows={ppmCandidatesSample} />
}
