import { redirect } from "next/navigation";

import { requirePermission } from "@/lib/auth/dal";

export default async function ClubStaffPage() {
  await requirePermission("club.staff.manage", "club");
  redirect("/club/team");
}
