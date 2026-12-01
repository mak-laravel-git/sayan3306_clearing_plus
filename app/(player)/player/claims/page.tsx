import { ClaimsScreen } from "@/components/player/claims-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function PlayerClaimsPage() {
  await requirePortal("player")

  return <ClaimsScreen />
}
