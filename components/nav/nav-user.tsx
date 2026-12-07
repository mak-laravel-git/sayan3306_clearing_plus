"use client";

import { ChevronsUpDown } from "lucide-react";

import { menuPanelMotion } from "@/components/nav/menu-motion";
import { UserMenuContent } from "@/components/user-menu-content";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "cn";
import type { UserMenuGroup, UserSummary } from "@/lib/nav";
import { roleLabel } from "@/lib/nav/role-labels";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** The signed-in person at the foot of the sidebar: avatar, name and role, with the account menu. */
export function NavUser({
  user,
  groups,
}: {
  user: UserSummary;
  groups: UserMenuGroup[];
}) {
  const { state, isMobile } = useSidebar();
  const side = !isMobile && state === "collapsed" ? "right" : "top";

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="h-[56px] rounded-2xl bg-white/[0.07] p-2 ring-1 ring-white/10 hover:bg-white/[0.12] group-data-[collapsible=icon]:size-9! group-data-[collapsible=icon]:p-0! group-data-[collapsible=icon]:ring-0"
            >
              <Avatar className="size-9 group-data-[collapsible=icon]:size-8">
                {user.avatar ? <AvatarImage src={user.avatar} alt="" /> : null}
                <AvatarFallback>{initials(user.name)}</AvatarFallback>
              </Avatar>
              <div className="grid min-w-0 flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-sm font-semibold text-white">{user.name}</span>
                <span className="truncate text-xs font-normal text-white/55">
                  {user.name.trim().toLowerCase() === roleLabel(user.role).toLowerCase() ? user.email : roleLabel(user.role) || user.email}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4 text-white/50 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className={cn(
              menuPanelMotion,
              "rounded-xl",
              side === "right" &&
                "data-[state=open]:slide-in-from-left-2 data-[state=closed]:slide-out-to-left-2",
            )}
            side={side}
            align="end"
            sideOffset={8}
          >
            <UserMenuContent user={user} groups={groups} />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
