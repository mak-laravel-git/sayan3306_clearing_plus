import { StaffScreen } from "@/components/club/staff-screen"
import { requirePortal } from "@/lib/auth/dal"

export default async function ClubStaffPage() {
  await requirePortal("club")

  return <StaffScreen />
}
