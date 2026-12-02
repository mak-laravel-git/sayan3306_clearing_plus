import { PaymentsScreen } from "@/components/player/payments-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("player")

  return <PaymentsScreen />
}
