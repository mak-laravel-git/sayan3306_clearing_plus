import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { PortalFrame } from "@/components/portal/portal-frame";
import { requirePortal } from "@/lib/auth/dal";
import { isLockedPlayerPath } from "@/lib/nav/registration-lock";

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

  return (
    <PortalFrame user={user} portalKey="player">
      {children}
    </PortalFrame>
  );
}
