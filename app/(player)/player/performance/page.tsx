import { PerformanceScreen } from "@/components/player/performance-screen";
import { requirePortal } from "@/lib/auth/dal";
import { getPerformance } from "@/lib/registration/performance";

export default async function PlayerPerformancePage() {
  await requirePortal("player");

  return <PerformanceScreen overview={await getPerformance()} />;
}
