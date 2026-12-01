import { FoundingSettingsScreen } from "@/components/admin/founding-settings-screen";
import { requirePortal } from "@/lib/auth/dal";

export default async function Page() {
  await requirePortal("admin");

  return <FoundingSettingsScreen />;
}
