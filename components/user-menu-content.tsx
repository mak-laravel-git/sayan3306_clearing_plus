"use client";

import { TransitionLink as Link } from "@/components/transitions/transition-link";

import { NavIcon } from "@/components/nav/nav-icon";
import { useCloseSidebar } from "@/components/nav/use-close-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { roleLabel } from "@/lib/nav/role-labels";
import type { UserMenuGroup, UserMenuItem, UserSummary } from "@/lib/nav";
import { cn } from "cn";

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function ItemBody({ item }: { item: UserMenuItem }) {
  const destructive = item.variant === "destructive";

  return (
    <>
      {item.icon ? (
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg",
            destructive ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary",
          )}
        >
          <NavIcon icon={item.icon} />
        </span>
      ) : null}
      <span className="grid min-w-0 flex-1 leading-tight">
        <span className="truncate text-sm font-medium">{item.title}</span>
        {item.description ? <span className="truncate text-xs font-normal text-muted-foreground">{item.description}</span> : null}
      </span>
    </>
  );
}

export function UserMenuContent({
  user,
  groups,
}: {
  user: UserSummary;
  groups: UserMenuGroup[];
}) {
  const closeSidebar = useCloseSidebar();
  const role = roleLabel(user.role);

  return (
    <>
      <div className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
        <Avatar className="size-11">
          {user.avatar ? <AvatarImage src={user.avatar} alt="" /> : null}
          <AvatarFallback>{initials(user.name)}</AvatarFallback>
        </Avatar>
        <div className="grid min-w-0 flex-1 gap-0.5 text-left leading-tight">
          <span className="truncate text-sm font-semibold">{user.name}</span>
          <span className="truncate text-xs text-muted-foreground">{user.email}</span>
          {role ? (
            <Badge variant="soft" className="mt-1 w-fit">
              {role}
            </Badge>
          ) : null}
        </div>
      </div>
      {groups.map((group) => (
        <div key={group.label}>
          <DropdownMenuSeparator />
          <DropdownMenuLabel className="text-[10.5px] font-bold tracking-[0.12em] uppercase">{group.label}</DropdownMenuLabel>
          <DropdownMenuGroup>
            {group.items.map((item) =>
              item.href ? (
                <DropdownMenuItem key={item.title} asChild className="gap-3 py-1.5">
                  <Link href={item.href} onClick={closeSidebar}>
                    <ItemBody item={item} />
                  </Link>
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  key={item.title}
                  variant={item.variant ?? "default"}
                  className="gap-3 py-1.5"
                  onSelect={() => item.onSelect?.()}
                >
                  <ItemBody item={item} />
                </DropdownMenuItem>
              ),
            )}
          </DropdownMenuGroup>
        </div>
      ))}
    </>
  );
}
