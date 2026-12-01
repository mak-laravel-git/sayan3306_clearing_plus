import { EmployerQueue } from "@/components/admin/queues";
import { adminEmployers } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";
import { employersSample } from "@/lib/preview/admin";

export default async function Page() {
  await requirePermission("employers.verify", "admin");

  const organizations = await adminEmployers();
  const preview = organizations.length === 0;

  return <EmployerQueue organizations={preview ? employersSample : organizations} preview={preview} />;
}
