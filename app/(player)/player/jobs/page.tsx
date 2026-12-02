import { redirect } from "next/navigation"

import { requirePortal } from "@/lib/auth/dal"

export default async function PlayerJobsPage() {
  await requirePortal("player")
  redirect("/player/claims")
}
