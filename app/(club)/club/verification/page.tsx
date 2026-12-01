import { ClubVerificationScreen } from "@/components/club/verification-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function ClubVerificationPage() {
  await requirePortal("club")

  return <ClubVerificationScreen />
}
