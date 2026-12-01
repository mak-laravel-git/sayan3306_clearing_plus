import { DataRequestQueue } from "@/components/admin/queues";
import { adminDataRequests } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";
import { dataRequestsSample } from "@/lib/preview/admin";

export default async function Page() {
  await requirePermission("data.requests.manage", "admin");

  const requests = await adminDataRequests();
  const preview = requests.length === 0;

  return <DataRequestQueue requests={preview ? dataRequestsSample : requests} preview={preview} />;
}
