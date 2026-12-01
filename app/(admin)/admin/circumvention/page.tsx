import { CircumventionScreen } from "@/components/admin/circumvention-screen";
import { requirePortal } from "@/lib/auth/dal";

export default async function Page() {
  await requirePortal("admin");

  return <CircumventionScreen />;
}
