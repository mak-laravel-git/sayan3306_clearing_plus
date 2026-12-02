import { MessagesScreen } from "@/components/player/messages-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("player")

  return <MessagesScreen />
}
