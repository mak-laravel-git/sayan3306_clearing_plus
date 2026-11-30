"use client";

import type { ReactNode } from "react";

import { NavMain } from "@/components/nav/nav-main";
import { NavUser } from "@/components/nav/nav-user";
import { useCloseSidebar } from "@/components/nav/use-close-sidebar";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Card } from "@/components/ui/card";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from "@/components/ui/sidebar";
import type { NavGroup, UserMenuGroup, UserSummary } from "@/lib/nav";

/**
 * The dashboard sidebar: logo row, the workspace card, grouped navigation and
 * the signed-in person. Sizes and colours come from the sidebar tokens and the
 * `components/ui/sidebar` primitives.
 */
export function AppSidebar({
  brand,
  workspace,
  groups,
  user,
  menu,
}: {
  brand: { href: string; label: string; logo: ReactNode };
  workspace?: { label: string; detail: string };
  groups: NavGroup[];
  user: UserSummary;
  menu: UserMenuGroup[];
}) {
  const closeSidebar = useCloseSidebar();

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <div className="flex h-16 shrink-0 items-center overflow-hidden border-b border-sidebar-border px-5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <Link
            href={brand.href}
            onClick={closeSidebar}
            aria-label={brand.label}
            className="flex items-center group-data-[collapsible=icon]:hidden"
          >
            {brand.logo}
          </Link>
        </div>
        {workspace ? (
          <div className="px-4 pt-4 group-data-[collapsible=icon]:hidden">
            <Card className="gap-0 rounded-xl border-0 bg-background p-3 ring-1 ring-mist/50">
              <p className="text-[10px] leading-[15px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
                {workspace.label}
              </p>
              <p className="truncate pt-0.5 text-sm leading-5 font-semibold text-foreground">{workspace.detail}</p>
            </Card>
          </div>
        ) : null}
      </SidebarHeader>

      <SidebarContent>
        <NavMain groups={groups} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={user} groups={menu} />
      </SidebarFooter>
    </Sidebar>
  );
}
