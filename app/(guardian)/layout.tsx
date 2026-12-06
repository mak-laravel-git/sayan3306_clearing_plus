import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { PortalFrame } from "@/components/portal/portal-frame";
import { requirePortal } from "@/lib/auth/dal";
import { isLockedGuardianPath } from "@/lib/nav/registration-lock";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/** The guardian dashboard. Another role gets a 403, a guest goes to the login page. */
export default async function GuardianLayout({ children }: { children: ReactNode }) {
  const user = await requirePortal("guardian");

  // Until staff have verified the guardian, the pages about the player stay closed (the API refuses them too).
  if (user.requirements?.guardian && !user.requirements.guardian.verified) {
    const pathname = (await headers()).get("x-pathname") ?? "";
    if (isLockedGuardianPath(pathname)) redirect("/guardian");
  }

  return (
    <PortalFrame user={user} portalKey="guardian">
      {children}
    </PortalFrame>
  );
}
