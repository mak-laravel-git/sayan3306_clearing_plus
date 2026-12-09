import { InvoicesScreen } from "@/components/admin/placements-screen";
import { getPlacements } from "@/lib/admin/placements";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page() {
  await requirePermission("placements.manage", "admin");

  return <InvoicesScreen placements={await getPlacements()} />;
}
