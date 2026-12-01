import { redirect } from "next/navigation";

import {
  AccountPageHeader,
  AccountSection,
} from "@/components/admin/account/account-chrome";
import { PreferencesForm } from "@/components/admin/settings/preferences-form";
import { getSession } from "@/lib/auth/auth-cookies";
import { requireUser } from "@/lib/auth/dal";
import { RouteReady } from "@/components/transitions/route-ready";

export default async function SettingsPage() {
  // First, so a person who still has to set up two-factor is sent there before this page asks the API for anything.
  const user = await requireUser();
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <RouteReady />
      <AccountPageHeader
        active="settings"
        title="Settings"
        description="Notification and time zone preferences for your account."
      />
      <AccountSection
        title="Preferences"
        description="Changes sync across sessions once you are signed in."
      >
        <PreferencesForm user={session.user} />
      </AccountSection>
    </div>
  );
}
