import { GuardianClaimsScreen } from "@/components/guardian/claims-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("guardian")

  return <GuardianClaimsScreen />
}
