import { PpmCvDraftsScreen } from "@/components/ppm/ppm-lists"
import { requirePortal } from "@/lib/auth/dal"
import { ppmCvDraftsSample } from "@/lib/preview/ppm"

export default async function Page() {
  await requirePortal("ppm")

  return <PpmCvDraftsScreen rows={ppmCvDraftsSample} />
}
