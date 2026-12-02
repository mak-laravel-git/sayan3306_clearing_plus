import { GuardianMessagesScreen } from "@/components/guardian/messages-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return <GuardianMessagesScreen />
}
