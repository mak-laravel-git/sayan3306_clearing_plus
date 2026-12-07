import { PayScreen } from "@/components/guardian/pay-screen"
import { getGuardedPlayers, getGuardianRegistration } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

/** Open before the guardian is verified: paying the fee never waits for that (only consent does). */
export default async function GuardianPayPage() {
  await requirePortal("guardian")
  const players = await getGuardedPlayers()
  const registrations = await Promise.all(players.map((player) => getGuardianRegistration(player.id)))

  return <PayScreen registrations={registrations} />
}
