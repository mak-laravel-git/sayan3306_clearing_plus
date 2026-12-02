import { PrivacyScreen } from "@/components/account/privacy-screen";
import { getDataRequests } from "@/lib/account/api";
import { requireUser } from "@/lib/auth/dal";

export default async function PrivacyPage() {
  const user = await requireUser();

  return <PrivacyScreen requests={await getDataRequests()} passwordConfirmed={Boolean(user.requirements?.password_confirmed)} />;
}
