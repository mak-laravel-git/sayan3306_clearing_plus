import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AccountChecklist, type ChecklistItem } from "@/components/account/account-checklist";
import { FootballSummary } from "@/components/account/football-summary";
import { ProfileDetailsForm } from "@/components/account/profile-details-form";
import { ProfileHero } from "@/components/account/profile-hero";
import { RegistrationSummary, registrationTone } from "@/components/account/registration-summary";
import { AccountPageHeader } from "@/components/admin/account/account-chrome";
import { STEP_LABEL } from "@/components/player/setup-hub";
import { RouteReady } from "@/components/transitions/route-ready";
import { Badge } from "@/components/ui/badge";
import { getSession } from "@/lib/auth/auth-cookies";
import { requireUser } from "@/lib/auth/dal";
import { getRegistration, type RegistrationView, type StepKey } from "@/lib/registration/api";

export default async function ProfilePage() {
  // First, so a person who still has to set up two-factor is sent there before this page asks the API for anything.
  await requireUser();
  const session = await getSession();
  if (!session) redirect("/login");
  const user = session.user;

  let registration: RegistrationView | null = null;
  if (user.role === "player") {
    try {
      registration = await getRegistration();
    } catch {
      registration = null;
    }
  }

  const items: ChecklistItem[] = [
    { id: "email", label: "Verify your email", hint: "Confirms the address used to sign in.", done: Boolean(user.email_verified_at), href: "/verify-email", action: "Verify" },
    { id: "phone", label: "Add a phone number", hint: "Lets our team reach you. Clubs never see it.", done: Boolean(user.phone) },
    { id: "photo", label: "Add a profile photo", hint: "Helps people recognise you across the workspace.", done: Boolean(user.avatar) },
    { id: "2fa", label: "Turn on two-factor", hint: "A second step at sign-in keeps the account safe.", done: user.two_factor_enabled, href: "/account/security", action: "Set up" },
  ];
  if (registration) {
    const hrefs = "/player/registration";
    (Object.keys(STEP_LABEL) as StepKey[])
      .filter((key) => key !== "photo" && registration.steps[key].applies)
      .forEach((key) =>
        items.push({
          id: key,
          label: STEP_LABEL[key],
          hint: registration.steps[key].done ? "Complete." : "Part of your player registration.",
          done: registration.steps[key].done,
          href: hrefs,
          action: "Continue",
        }),
      );
  }

  const badges = registration ? (
    <Badge variant={registrationTone(registration)}>
      <ShieldCheck data-icon="inline-start" aria-hidden />
      {registration.live ? "Verified player" : registration.status_label}
    </Badge>
  ) : null;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <RouteReady />
      <AccountPageHeader active="profile" title="Profile" description="Who you are on the platform, and how complete your account is." />
      <ProfileHero user={user} extraBadges={badges} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex min-w-0 flex-col gap-6">
          <AccountChecklist items={items} />
          <section className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
            <h3 className="font-display text-base font-semibold">Personal details</h3>
            <p className="mt-0.5 mb-4 text-sm text-muted-foreground">Your name and the email you sign in with.</p>
            <ProfileDetailsForm user={user} />
          </section>
          {registration ? <FootballSummary registration={registration} /> : null}
        </div>

        <aside className="flex flex-col gap-6">
          {registration ? <RegistrationSummary registration={registration} /> : null}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-xs">
            <h3 className="font-display text-base font-semibold">Security</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {user.two_factor_enabled ? "Two-factor is on." : "Two-factor is off."}
            </p>
            <div className="mt-3 flex flex-col gap-1.5 text-sm">
              <Link href="/account/security" className="font-medium text-primary hover:underline">Password and two-factor</Link>
              <Link href="/account/devices" className="font-medium text-primary hover:underline">Signed-in devices</Link>
              <Link href="/account/activity" className="font-medium text-primary hover:underline">Recent activity</Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
