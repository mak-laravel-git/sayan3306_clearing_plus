import type { ReactNode } from "react";

import { SidebarInset } from "@/components/ui/sidebar";

/** The page next to the sidebar: the header, then a scrolling column no wider than 1440px with 32px padding. */
export function AppContent({
  header,
  children,
}: {
  header: ReactNode;
  children: ReactNode;
}) {
  return (
    <SidebarInset className="min-h-0 overflow-hidden">
      {header}
      <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 p-4 md:p-8">{children}</div>
      </div>
    </SidebarInset>
  );
}
