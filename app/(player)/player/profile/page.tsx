import { ProfileScreen } from "@/components/player/profile-screen"
import { requirePortal } from "@/lib/auth/dal"
import { getRegistration } from "@/lib/registration/api"

export default async function Page() {
  const user = await requirePortal("player")

  return <ProfileScreen name={user.name} avatar={user.avatar} registration={await getRegistration()} />
}
