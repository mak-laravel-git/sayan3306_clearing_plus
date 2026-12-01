import { JobsScreen } from "@/components/player/jobs-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function PlayerJobsPage() {
  await requirePortal("player")

  return <JobsScreen />
}
