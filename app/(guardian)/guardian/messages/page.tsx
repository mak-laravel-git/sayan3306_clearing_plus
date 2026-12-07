import { MessageSquare } from "lucide-react"

import { GuardianEmptyState } from "@/components/guardian/guardian-empty-state"
import { getGuardedPlayers } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <GuardianEmptyState
      title="PPM conversations"
      description="The conversations your young player has with their Placement Manager."
      empty="No conversations yet"
      will="When a Placement Manager opens a conversation about a Claim, you are copied here automatically and can read it."
      players={await getGuardedPlayers()}
      icon={MessageSquare}
    />
  )
}
