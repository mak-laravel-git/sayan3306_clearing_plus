import { VideosScreen } from "@/components/player/videos-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function Page() {
  await requirePortal("player")

  return <VideosScreen />
}
