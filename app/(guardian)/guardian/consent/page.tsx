import { ConsentScreen } from "@/components/guardian/consent-screen"
import { getGuardedPlayers } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function GuardianConsentPage() {
  await requirePortal("guardian")

  return <ConsentScreen players={await getGuardedPlayers()} />
}
