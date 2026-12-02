import { PpmMessagesScreen } from "@/components/ppm/messages-screen";
import { requirePortal } from "@/lib/auth/dal";

export default async function PpmMessagesPage() {
  await requirePortal("ppm");

  return <PpmMessagesScreen />;
}
