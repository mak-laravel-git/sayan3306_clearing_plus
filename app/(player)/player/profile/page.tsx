import { ProfileScreen } from "@/components/player/profile-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("player")

  return <ProfileScreen />
}
