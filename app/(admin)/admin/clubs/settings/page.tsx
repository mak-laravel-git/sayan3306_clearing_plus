import { ClubSettingsScreen } from "@/components/admin/clubs/club-settings-screen";
import { getClubSettings, listLeagueFees } from "@/lib/admin/clubs";
import { forbidden } from "next/navigation";

import { hasPermission, requirePortal } from "@/lib/auth/dal";

export default async function ClubSettingsPage() {
  const user = await requirePortal("admin");
  const canManage = hasPermission(user, "clubs.settings.manage");
  if (!canManage && !hasPermission(user, "clubs.settings.view")) forbidden();

  const [{ settings }, leagues] = await Promise.all([getClubSettings(), listLeagueFees()]);

  return <ClubSettingsScreen settings={settings} leagues={leagues} canManage={canManage} />;
}
