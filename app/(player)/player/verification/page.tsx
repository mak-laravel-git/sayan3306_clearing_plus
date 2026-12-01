import { VerificationScreen } from "@/components/player/verification-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("player")

  return <VerificationScreen />
}
