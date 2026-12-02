import { FlaggedMessagesScreen } from "@/components/ppm/flagged-messages-screen";
import { requirePortal } from "@/lib/auth/dal";

export default async function Page() {
  await requirePortal("ppm");

  return <FlaggedMessagesScreen />;
}
