"use client";

import { ChevronDown } from "lucide-react";

import { menuPanelMotion } from "@/components/nav/menu-motion";
import { UserMenuContent } from "@/components/user-menu-content";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "cn";
import type { UserMenuGroup, UserSummary } from "@/lib/nav";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** The account button: a 34px avatar and a chevron in the dashboard header, the round avatar alone on the public site. */
export function HeaderUser({
  user,
  groups,
  avatarOnly = false,
}: {
  user: UserSummary;
  groups: UserMenuGroup[];
  avatarOnly?: boolean;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={avatarOnly ? "size-9 rounded-full p-0" : "h-[42px] gap-2 rounded-full py-1 pr-2 pl-1"}
          aria-label="Account menu"
        >
          <Avatar className={avatarOnly ? "size-8" : "size-[34px]"}>
            {user.avatar ? <AvatarImage src={user.avatar} alt="" /> : null}
            <AvatarFallback>{initials(user.name)}</AvatarFallback>
          </Avatar>
          {avatarOnly ? null : <ChevronDown className="size-4 text-slate-500" />}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className={cn(menuPanelMotion, "rounded-xl")} side="bottom" align="end" sideOffset={8}>
        <UserMenuContent user={user} groups={groups} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
