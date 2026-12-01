import { SafeguardingQueue } from "@/components/admin/queues";
import { adminSafeguarding } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";
import { safeguardingSample } from "@/lib/preview/admin";

export default async function Page() {
  await requirePermission("safeguarding.manage", "admin");

  const reports = await adminSafeguarding();
  const preview = reports.length === 0;

  return <SafeguardingQueue reports={preview ? safeguardingSample : reports} preview={preview} />;
}
