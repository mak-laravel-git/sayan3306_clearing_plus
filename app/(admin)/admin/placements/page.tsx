import { PlacementsScreen } from "@/components/admin/placements-screen";
import { getPaymentTerms, getPlacements } from "@/lib/admin/placements";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page() {
  await requirePermission("placements.manage", "admin");

  const [placements, defaultDays] = await Promise.all([getPlacements(), getPaymentTerms()]);

  return <PlacementsScreen placements={placements} defaultDays={defaultDays} />;
}
