import { ClubVerificationScreen } from "@/components/club/verification-screen"
import { hasPermission, requirePortal } from "@/lib/auth/dal"

export default async function ClubVerificationPage() {
  const user = await requirePortal("club")

  return <ClubVerificationScreen canUpload={hasPermission(user, "club.profile.update")} />
}
