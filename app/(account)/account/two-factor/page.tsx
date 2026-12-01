import { ShieldAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { AccountSection } from "@/components/admin/account/account-chrome";
import { TwoFactorSection } from "@/components/admin/profile/two-factor-section";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { PageHeader } from "@/components/portal-ui/page-header";
import { RouteReady } from "@/components/transitions/route-ready";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth/dal";
import { homeFor } from "@/lib/auth/portals";

/**
 * The one page a person can use while their role still needs two-factor: only
 * the two-factor setup, nothing else. Everything else sends them here until it
 * is done, then opens normally.
 */
export default async function TwoFactorPage() {
  const user = await requireUser();
  const setupRequired = Boolean(user.requirements?.two_factor_setup_needed);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <RouteReady />

      <PageHeader
        eyebrow="Account"
        title="Two-factor authentication"
        description="An authenticator app gives a second step at every sign-in."
      />

      {setupRequired ? (
        <Alert className="border-amber-500/40 bg-amber-500/10 text-amber-900">
          <ShieldAlert aria-hidden />
          <AlertTitle>Two-factor authentication required</AlertTitle>
          <AlertDescription className="text-amber-900/80">Your account type must use two-factor authentication. Turn it on below; the rest of the site opens as soon as it is on.</AlertDescription>
        </Alert>
      ) : (
        <Button asChild className="w-fit">
          <Link href={homeFor(user)}>Continue to your dashboard</Link>
        </Button>
      )}

      <AccountSection title="Authenticator app" description="Scan the code with your authenticator app, then enter the 6-digit code to confirm.">
        <TwoFactorSection enabled={user.two_factor_enabled} passwordConfirmed={Boolean(user.requirements?.password_confirmed)} />
      </AccountSection>
    </div>
  );
}
