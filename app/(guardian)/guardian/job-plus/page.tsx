import { Briefcase } from "lucide-react"

import { GuardianEmptyState } from "@/components/guardian/guardian-empty-state"
import { getGuardedPlayers } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return (
    <GuardianEmptyState
      title="Job+ consent"
      description="Job+ is the career pathway outside football. It needs its own consent, separate from the football profile."
      empty="No Job+ request yet"
      will="If your young player asks to join Job+, you are asked for consent here before anything starts."
      players={await getGuardedPlayers()}
      icon={Briefcase}
    />
  )
}
