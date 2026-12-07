import { Handshake } from "lucide-react"

import { GuardianEmptyState } from "@/components/guardian/guardian-empty-state"
import { getGuardedPlayers } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <GuardianEmptyState
      title="Claim notifications"
      description="Every club Claim on your young player, and what the Placement Manager decides."
      empty="No Claims yet"
      will="When a club makes a Claim, you see it here at once with its status. A Placement Manager reviews each Claim and speaks to you and the player before anything is decided."
      players={await getGuardedPlayers()}
      icon={Handshake}
    />
  )
}
