"use client";

import { Bell, Search } from "lucide-react";
import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function useModifierLabel() {
  return useSyncExternalStore(
    () => () => {},
    () => (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"),
    () => "Ctrl",
  );
}

/**
 * The dashboard header: sidebar toggle, the area (eyebrow) and the page title,
 * then search, notifications and the account menu on the right.
 */
export function AppHeader({
  eyebrow,
  title,
  unread = 0,
  actions,
}: {
  eyebrow: string;
  title: string;
  unread?: number;
  actions?: ReactNode;
}) {
  const modifier = useModifierLabel();

  return (
    <header className="sticky top-3 z-20 mx-3 mt-3 flex h-16 shrink-0 items-center gap-3 rounded-[22px] bg-white/90 px-3 shadow-[0_14px_36px_-20px_rgba(14,42,82,0.45)] ring-1 ring-slate-200/70 backdrop-blur-xl md:mx-4 md:px-4">
      <Tooltip>
        <TooltipTrigger asChild>
          <SidebarTrigger className="size-10 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200" />
        </TooltipTrigger>
        <TooltipContent side="bottom" className="flex items-center gap-2">
          Toggle sidebar
          <kbd className="rounded border bg-muted px-1 font-sans text-[10px] text-muted-foreground">{modifier} B</kbd>
        </TooltipContent>
      </Tooltip>

      <div className="min-w-0">
        <p className="truncate text-[10.5px] leading-[15.75px] font-bold tracking-[0.14em] text-slate-400 uppercase">{eyebrow}</p>
        <h1 className="truncate font-heading text-[15px] leading-[22.5px] font-bold text-slate-900">{title}</h1>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <InputGroup className="hidden h-10 w-64 rounded-full border-transparent bg-slate-100 md:flex">
          <InputGroupAddon>
            <Search className="size-4 text-slate-500" />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search..." aria-label="Search" />
        </InputGroup>

        <Button variant="ghost" size="icon" className="relative size-10 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200" aria-label="Notifications">
          <Bell className="size-5" />
          {unread > 0 ? (
            <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] leading-none font-bold text-primary-foreground">
              {unread}
            </span>
          ) : null}
        </Button>

        {actions}
      </div>
    </header>
  );
}
