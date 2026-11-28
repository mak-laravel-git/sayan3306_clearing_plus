import type { ReactNode } from "react";

import { RouteReady } from "@/components/transitions/route-ready";

/** The heading and width every plain working page of a dashboard shares. */
export function PageShell({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <RouteReady />
      <header className="space-y-1">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">{title}</h1>
        {intro ? <p className="max-w-2xl text-sm text-muted-foreground">{intro}</p> : null}
      </header>
      {children}
    </div>
  );
}
