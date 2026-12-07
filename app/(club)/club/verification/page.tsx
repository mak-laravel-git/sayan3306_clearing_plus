import { ClubVerificationScreen } from "@/components/club/verification-screen"
import { hasPermission, requirePermission } from "@/lib/auth/dal"

export default async function ClubVerificationPage() {
  const user = await requirePermission("club.profile.update", "club")

  return <ClubVerificationScreen canUpload={hasPermission(user, "club.profile.update")} />
}
