import { PaymentsScreen } from "@/components/player/payments-screen"
import { requirePortal } from "@/lib/auth/dal"
import { getRegistration, getRegistrationPayments } from "@/lib/registration/api"

export default async function Page() {
  await requirePortal("player")
  const [payments, registration] = await Promise.all([getRegistrationPayments(), getRegistration()])

  return <PaymentsScreen payments={payments} expiresAt={registration.expires_at} />
}
