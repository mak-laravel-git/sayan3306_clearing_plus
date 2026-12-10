import { RegisterInterestScreen } from "@/components/admin/register-interest-screen";
import { getInterest } from "@/lib/admin/interest";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page() {
  await requirePermission("registrations.review", "admin");
  const { rows } = await getInterest();

  return <RegisterInterestScreen rows={rows} />;
}
