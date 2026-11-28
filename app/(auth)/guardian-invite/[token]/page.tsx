import { GuardianInviteForm } from "@/components/guardian/invite-form";
import { requestGuardianInvitation } from "@/lib/auth/laravel-auth";

export default async function GuardianInvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const invitation = await requestGuardianInvitation(token).catch(() => null);

  return <GuardianInviteForm token={token} invitation={invitation} />;
}
