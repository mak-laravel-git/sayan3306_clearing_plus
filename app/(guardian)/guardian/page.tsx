import { GuardianPlayersScreen } from "@/components/guardian/players-screen";
import { getGuardedPlayers } from "@/lib/account/api";
import { requirePortal } from "@/lib/auth/dal";

export default async function GuardianDashboardPage() {
  const user = await requirePortal("guardian");

  return <GuardianPlayersScreen name={user.name} players={await getGuardedPlayers()} />;
}
