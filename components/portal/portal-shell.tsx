"use client";

import { History, LogOut, MonitorSmartphone, Settings, Shield, ShieldCheck, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { useMemo, type ReactNode } from "react";

import { AppContent } from "@/components/layout/app-content";
import { AppHeader } from "@/components/layout/app-header";
import { AppShell } from "@/components/layout/app-shell";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { HeaderUser } from "@/components/nav/header-user";
import { useTransitionController } from "@/components/transitions/transition-provider";
import { TimezoneProvider } from "@/lib/datetime/timezone";
import { ACCOUNT_HOME, PORTALS, portalOfPath } from "@/lib/auth/portals";
import type { NavGroup, UserMenuGroup, UserSummary } from "@/lib/nav";
import { roleLabel } from "@/lib/nav/role-labels";
import { navFor } from "@/lib/nav/portal-nav";
import type { PortalKey, User } from "@/types/auth";

/**
 * One shell for every dashboard. Which menu and which brand label it shows
 * follow the person's role; the pages and the API still refuse what the role
 * may not open.
 */
export function PortalShell({
  user,
  portalKey,
  onLogout,
  defaultOpen = true,
  brandLabel = "Clearing+",
  logoUrl = null,
  children,
}: {
  user: User;
  /** The dashboard this shell belongs to; null for an account without a role. */
  portalKey: PortalKey | null;
  onLogout: () => void | Promise<void>;
  defaultOpen?: boolean;
  brandLabel?: string;
  logoUrl?: string | null;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const { runTransitionAction } = useTransitionController();

  const portal = portalKey ? PORTALS[portalKey] : portalOfPath(pathname);
  const home = { title: portal?.label ?? "Account", href: portal?.home ?? ACCOUNT_HOME };

  const summary: UserSummary = {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    role: user.role,
    timezone: user.timezone,
  };

  const menu = useMemo<UserMenuGroup[]>(
    () => [
      {
        label: "Account",
        items: [
          { title: "Profile", description: "Your photo, name and email", href: "/account/profile", icon: UserRound },
          { title: "Security", description: "Password and two-factor", href: "/account/security", icon: Shield },
          { title: "Devices", description: "Where you are signed in", href: "/account/devices", icon: MonitorSmartphone },
          { title: "Privacy and data", description: "Copy of your data, safety concerns", href: "/account/privacy", icon: ShieldCheck },
          { title: "My activity", description: "Sign-ins and account changes", href: "/account/activity", icon: History },
          { title: "Settings", description: "Notifications and time zone", href: "/account/settings", icon: Settings },
        ],
      },
      {
        label: "Session",
        items: [
          {
            title: "Log out",
            description: "End this session",
            icon: LogOut,
            variant: "destructive",
            onSelect: () => {
              void runTransitionAction(onLogout);
            },
          },
        ],
      },
    ],
    [onLogout, runTransitionAction],
  );

  // Cheap to build, and it depends on the person's current permissions, so it is not memoized.
  const groups = navFor(portal?.key ?? null, user);
  const title = pageTitle(pathname, groups) ?? home.title;

  return (
    <AppShell defaultOpen={defaultOpen}>
      <AppSidebar
        brand={{
          href: home.href,
          label: brandLabel,
          logo: (
            // eslint-disable-next-line @next/next/no-img-element -- brand file is served from this app
            <img
              src={logoUrl ?? "/images/brand/clearing-plus-logo.png"}
              alt={brandLabel}
              className="h-16 w-auto max-w-[260px] object-contain"
            />
          ),
          icon: (
            // eslint-disable-next-line @next/next/no-img-element -- brand file is served from this app
            <img src="/images/brand/clearing-plus-icon.png" alt="" className="size-10 object-contain" />
          ),
        }}
        site={{ href: "/", label: "Visit public site" }}
        workspace={{ label: `${home.title} workspace`, detail: user.club?.name ?? brandLabel }}
        groups={groups}
        user={summary}
        menu={menu}
      />
      <AppContent header={<AppHeader eyebrow={home.title} title={title} actions={<HeaderUser user={summary} groups={menu} />} />}>
        <TimezoneProvider preference={user.timezone}>{children}</TimezoneProvider>
      </AppContent>
    </AppShell>
  );
}

/** The title of the page the person is on: the nav item with the longest matching address. */
function pageTitle(pathname: string, groups: NavGroup[]): string | null {
  let best: { title: string; length: number } | null = null;

  const consider = (title: string, href?: string) => {
    const path = href?.split("#")[0];
    if (!path) return;
    const matches = pathname === path || (path.length > 1 && pathname.startsWith(`${path}/`));
    if (matches && (best === null || path.length > best.length)) best = { title, length: path.length };
  };

  for (const group of groups) {
    for (const item of group.items) {
      consider(item.title, item.href);
      for (const child of item.children ?? []) consider(child.title, child.href);
    }
  }

  return (best as { title: string } | null)?.title ?? null;
}
