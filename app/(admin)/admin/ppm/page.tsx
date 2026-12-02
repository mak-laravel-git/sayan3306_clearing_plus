import { AssignmentManager } from "@/components/admin/queues";
import { adminAssignments } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page() {
  await requirePermission("ppm.assignments.manage", "admin");

  const assignments = await adminAssignments();
  return <AssignmentManager assignments={assignments} />;
}
