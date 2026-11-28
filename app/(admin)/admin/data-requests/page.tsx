import { DataRequestQueue } from "@/components/admin/queues";
import { adminDataRequests } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page() {
  await requirePermission("data.requests.manage", "admin");

  return <DataRequestQueue requests={await adminDataRequests()} />;
}
