import { SearchScreen } from "@/components/club/search-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function ClubSearchPage() {
  await requirePortal("club")

  return <SearchScreen />
}
