import { ClubPaymentsScreen } from "@/components/club/payments-screen"
import { requirePermission } from "@/lib/auth/dal"

export default async function ClubPaymentsPage() {
  await requirePermission("club.terms.accept", "club")

  return <ClubPaymentsScreen />
}
