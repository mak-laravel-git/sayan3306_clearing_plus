import { AssignmentManager } from "@/components/admin/queues";
import { adminAssignments } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";
import { assignmentsSample } from "@/lib/preview/admin";

export default async function Page() {
  await requirePermission("ppm.assignments.manage", "admin");

  const assignments = await adminAssignments();
  const preview = assignments.length === 0;

  return <AssignmentManager assignments={preview ? assignmentsSample : assignments} preview={preview} />;
}
