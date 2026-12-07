import { Eye } from "lucide-react"

import { GuardianEmptyState } from "@/components/guardian/guardian-empty-state"
import { getGuardedPlayers } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <GuardianEmptyState
      title="Player's messages (read-only)"
      description="You can see what your child sees. There is no reply box on this screen."
      empty="No messages yet"
      will="Every message and notification your child receives appears here as well, read-only."
      players={await getGuardedPlayers()}
      icon={Eye}
    />
  )
}
