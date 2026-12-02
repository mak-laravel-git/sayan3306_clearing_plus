import type { Metadata } from "next";
import type { ReactNode } from "react";

import { PortalFrame } from "@/components/portal/portal-frame";
import { requireUser } from "@/lib/auth/dal";
import { portalForRole } from "@/lib/auth/portals";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * Every signed-in person's own account: profile, security, devices, activity,
 * settings. It is open to every role, so this layout does not look at roles.
 * A role that must use two-factor but has not set it up is sent to the
 * two-factor page by `requireUser`, which every page here calls first.
 */
export default async function AccountLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();

  return (
    <PortalFrame user={user} portalKey={portalForRole(user.role)?.key ?? null}>
      {children}
    </PortalFrame>
  );
}
