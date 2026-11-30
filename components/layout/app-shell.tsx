"use client";

import type { ReactNode } from "react";

import { ShellSidebarBridge } from "@/components/layout/shell-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { cn } from "cn";

export function AppShell({
  children,
  defaultOpen = true,
  className,
}: {
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      className={cn("cp-portal h-svh min-h-0 overflow-hidden bg-[#F5F6F8]", className)}
    >
      <ShellSidebarBridge>{children}</ShellSidebarBridge>
    </SidebarProvider>
  );
}
