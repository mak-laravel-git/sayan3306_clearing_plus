import { GuardianLinksTable } from "@/components/admin/queues";
import { adminGuardianLinks } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page() {
  await requirePermission("guardians.view", "admin");

  return <GuardianLinksTable links={await adminGuardianLinks()} />;
}
