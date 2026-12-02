import { ClaimsScreen } from "@/components/club/claims-screen";
import { requirePortal } from "@/lib/auth/dal";

export default async function ClubClaimsPage() {
  await requirePortal("club");

  return <ClaimsScreen />;
}
