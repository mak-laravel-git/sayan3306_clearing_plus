"use client";

import { TransitionLink as Link } from "@/components/transitions/transition-link";
import type { ReactNode } from "react";

import { PageHeader } from "@/components/portal-ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { accountTabs, type AccountTab } from "@/lib/admin/account";
import { cn } from "cn";

export function AccountNav({ active }: { active: AccountTab }) {
  return (
    <Tabs value={active} className="max-w-full">
      <TabsList
        variant="line"
        aria-label="Account"
        className="h-auto w-full justify-start gap-1 overflow-x-auto overflow-y-hidden border-b border-border p-0"
      >
        {accountTabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            value={tab.id}
            asChild
            className="h-10 flex-none rounded-none px-3.5 text-sm after:bottom-0 data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:after:opacity-100"
          >
            <Link href={tab.href}>{tab.title}</Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

export function AccountPageHeader({
  active,
  title,
  description,
}: {
  active: AccountTab;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-5">
      <PageHeader eyebrow="Account" title={title} description={description} />
      <AccountNav active={active} />
    </div>
  );
}

/**
 * One settings section: title and description on the left, the form or list
 * in a card on the right. Stacks on small screens.
 */
export function AccountSection({
  title,
  description,
  children,
  danger = false,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  danger?: boolean;
}) {
  return (
    <section className="grid gap-4 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-10">
      <div className="space-y-1 lg:sticky lg:top-24 lg:self-start">
        <h3
          className={cn(
            "font-display text-[15px] font-bold tracking-tight text-slate-900",
            danger && "text-destructive",
          )}
        >
          {title}
        </h3>
        {description ? (
          <p className="text-sm leading-6 text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <Card className={cn("min-w-0", danger && "border-destructive/30 bg-destructive/5")}>
        <CardContent>{children}</CardContent>
      </Card>
    </section>
  );
}
