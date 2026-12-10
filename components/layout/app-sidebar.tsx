"use client";

import { Globe } from "lucide-react";
import type { ReactNode } from "react";

import { NavMain } from "@/components/nav/nav-main";
import { NavUser } from "@/components/nav/nav-user";
import { useCloseSidebar } from "@/components/nav/use-close-sidebar";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { NavGroup, UserMenuGroup, UserSummary } from "@/lib/nav";

/**
 * The dashboard sidebar: logo row, the workspace card, grouped navigation, a
 * way back to the public site and the signed-in person. Sizes and colours come
 * from the sidebar tokens and the `components/ui/sidebar` primitives. When the
 * sidebar is collapsed the full logo gives way to the square `icon`.
 */
export function AppSidebar({
  brand,
  workspace,
  groups,
  user,
  menu,
  site,
}: {
  brand: { href: string; label: string; logo: ReactNode; icon: ReactNode };
  workspace?: { label: string; detail: string };
  groups: NavGroup[];
  user: UserSummary;
  menu: UserMenuGroup[];
  /** The public site this dashboard belongs to. */
  site?: { href: string; label: string };
}) {
  const closeSidebar = useCloseSidebar();

  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarHeader className="z-10 shrink-0 gap-3 p-3 group-data-[collapsible=icon]:p-2">
        <div className="flex h-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white px-3 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] group-data-[collapsible=icon]:size-10 group-data-[collapsible=icon]:self-center group-data-[collapsible=icon]:px-0">
          <Link
            href={brand.href}
            onClick={closeSidebar}
            aria-label={brand.label}
            className="flex w-full items-center justify-center group-data-[collapsible=icon]:hidden [&_img]:max-h-11 [&_img]:w-full [&_img]:object-contain"
          >
            {brand.logo}
          </Link>
          <Link
            href={brand.href}
            onClick={closeSidebar}
            aria-label={brand.label}
            className="hidden size-9 items-center justify-center group-data-[collapsible=icon]:flex [&_img]:size-8"
          >
            {brand.icon}
          </Link>
        </div>
        {workspace ? (
          <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.07] px-3 py-2.5 ring-1 ring-white/10 backdrop-blur group-data-[collapsible=icon]:hidden">
            <span className="size-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.18)]" aria-hidden />
            <div className="min-w-0">
              <p className="text-[10px] leading-[15px] font-semibold tracking-[0.18em] text-white/50 uppercase">
                {workspace.label}
              </p>
              <p className="truncate text-sm leading-5 font-semibold text-white">{workspace.detail}</p>
            </div>
          </div>
        ) : null}
      </SidebarHeader>

      <SidebarContent className="px-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.18)_transparent]">
        <NavMain groups={groups} />
      </SidebarContent>

      <SidebarFooter className="shrink-0 gap-2 border-t border-white/10 p-3 group-data-[collapsible=icon]:p-2">
        {site ? (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={site.label}>
                <Link href={site.href} onClick={closeSidebar}>
                  <Globe />
                  <span>{site.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        ) : null}
        <NavUser user={user} groups={menu} />
      </SidebarFooter>
    </Sidebar>
  );
}
