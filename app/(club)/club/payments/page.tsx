import { ClubPaymentsScreen } from "@/components/club/payments-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function ClubPaymentsPage() {
  await requirePortal("club")

  return <ClubPaymentsScreen />
}
