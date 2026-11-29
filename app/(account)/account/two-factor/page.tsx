import { ShieldAlert } from "lucide-react";

import { AccountSection } from "@/components/admin/account/account-chrome";
import { TwoFactorSection } from "@/components/admin/profile/two-factor-section";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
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
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <RouteReady />

      <header className="space-y-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Two-factor authentication</h1>
        <p className="text-sm text-muted-foreground">An authenticator app gives a second step at every sign-in.</p>
      </header>

      {setupRequired ? (
        <div role="alert" className="flex gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />
          <p>Your account type must use two-factor authentication. Turn it on below; the rest of the site opens as soon as it is on.</p>
        </div>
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
