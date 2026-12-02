import { GuardianLinksTable } from "@/components/admin/queues";
import { adminGuardianLinks } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";
import { guardianLinksSample } from "@/lib/preview/admin";

export default async function Page() {
  await requirePermission("guardians.view", "admin");

  const links = await adminGuardianLinks();
  const preview = links.length === 0;

  return <GuardianLinksTable links={preview ? guardianLinksSample : links} preview={preview} />;
}
