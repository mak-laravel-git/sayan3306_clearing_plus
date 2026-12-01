import { ClubMessagesScreen } from "@/components/club/messages-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function ClubMessagesPage() {
  await requirePortal("club")

  return <ClubMessagesScreen />
}
