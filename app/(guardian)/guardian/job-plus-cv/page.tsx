import { FileCheck2 } from "lucide-react"

import { GuardianEmptyState } from "@/components/guardian/guardian-empty-state"
import { getGuardedPlayers } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <GuardianEmptyState
      title="Job+ CV sign-off"
      description="Approve the final CV before it is published."
      empty="No CV to approve yet"
      will="When a Job+ CV is ready, you read and approve it here before employers can see it."
      players={await getGuardedPlayers()}
      icon={FileCheck2}
    />
  )
}
