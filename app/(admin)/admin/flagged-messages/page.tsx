import { FlaggedMessagesScreen } from "@/components/ppm/flagged-messages-screen";
import { requirePortal } from "@/lib/auth/dal";

/** Admins see the same flagged messages as the Placement Managers. */
export default async function Page() {
  await requirePortal("admin");

  return <FlaggedMessagesScreen eyebrow="Platform Admin" />;
}
