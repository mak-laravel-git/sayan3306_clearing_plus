import { GuardiansScreen } from "@/components/player/guardians-screen";
import { getGuardians } from "@/lib/account/api";
import { requirePortal } from "@/lib/auth/dal";

export default async function PlayerGuardiansPage() {
  await requirePortal("player");

  return <GuardiansScreen overview={await getGuardians()} />;
}
