import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { CompleteAccountNotice } from "@/components/player/complete-account-notice";
import { STEP_LABEL } from "@/components/player/setup-hub";
import { PortalFrame } from "@/components/portal/portal-frame";
import { requirePortal } from "@/lib/auth/dal";
import { isLockedPlayerPath } from "@/lib/nav/registration-lock";
import { getRegistration } from "@/lib/registration/api";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * The player dashboard. Another role gets a 403, a guest goes to the login page.
 * Until the registration is approved, the pages that need it send the player back to the setup
 * hub; the API refuses their calls as well, so typing the address gets nowhere.
 */
export default async function PlayerLayout({ children }: { children: ReactNode }) {
  const user = await requirePortal("player");
  const registration = user.requirements?.registration;

  if (registration && !registration.live) {
    const pathname = (await headers()).get("x-pathname") ?? "";
    if (isLockedPlayerPath(pathname)) redirect("/player");
  }

  const view = registration && !registration.live ? await getRegistration() : null;
  const applies = view ? Object.values(view.steps).filter((step) => step.applies) : [];

  return (
    <PortalFrame user={user} portalKey="player">
      {children}
      {view ? (
        <CompleteAccountNotice
          userId={user.id}
          waiting={view.status === "submitted" || view.status === "rejected"}
          nextLabel={view.next_step ? STEP_LABEL[view.next_step] : null}
          done={applies.filter((step) => step.done).length}
          total={applies.length}
        />
      ) : null}
    </PortalFrame>
  );
}
