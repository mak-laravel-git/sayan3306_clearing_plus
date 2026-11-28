import { EmployerQueue } from "@/components/admin/queues";
import { adminEmployers } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page() {
  await requirePermission("employers.verify", "admin");

  return <EmployerQueue organizations={await adminEmployers()} />;
}
