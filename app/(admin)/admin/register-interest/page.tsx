import { RegisterInterestScreen } from "@/components/admin/register-interest-screen";
import { requirePortal } from "@/lib/auth/dal";

export default async function Page() {
  await requirePortal("admin");

  return <RegisterInterestScreen />;
}
