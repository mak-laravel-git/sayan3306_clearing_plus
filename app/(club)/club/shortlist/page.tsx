import { ShortlistScreen } from "@/components/club/shortlist-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function ClubShortlistPage() {
  await requirePortal("club")

  return <ShortlistScreen />
}
