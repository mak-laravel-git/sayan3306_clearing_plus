import { PpmIntroductionsScreen } from "@/components/ppm/ppm-lists"
import { requirePortal } from "@/lib/auth/dal"
import { ppmIntroductionsSample } from "@/lib/preview/ppm"

export default async function Page() {
  await requirePortal("ppm")

  return <PpmIntroductionsScreen rows={ppmIntroductionsSample} />
}
