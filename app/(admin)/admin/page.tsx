import type { Route } from "next";
import { CreditCard, Receipt, Sprout, UserCheck, Users, Wallet } from "lucide-react";

import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { RouteReady } from "@/components/transitions/route-ready";
import { Panel } from "@/components/portal-ui/panel";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { StatCard } from "@/components/portal-ui/stat-card";
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner";
import { getAdminOverviewOrNull } from "@/lib/admin/overview";
import { getStatsOrNull } from "@/lib/admin/stats";
import { getCurrentUser, hasPermission } from "@/lib/auth/dal";

const pounds = (minor: number) => `£${(minor / 100).toLocaleString("en-GB", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

/** The dashboard shows only what the API counted: nothing here is a sample. */
export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  const canAudit = user !== null && hasPermission(user, "application.audit.view");
  const canMedia = user !== null && hasPermission(user, "media.manage");
  const firstName = user?.name.trim().split(/\s+/)[0] || "Admin";

  const [overview, audit, media] = await Promise.all([
    getAdminOverviewOrNull(),
    canAudit ? getStatsOrNull("audit") : null,
    canMedia ? getStatsOrNull("media") : null,
  ]);

  const stats = overview?.stats ?? {};
  const queue = overview?.queue ?? {};

  const actionQueue: { href: string; label: string; value: number }[] = [
    ...(queue.registrations !== undefined ? [{ href: "/admin/player-registrations", label: "Player registrations to review", value: queue.registrations }] : []),
    ...(queue.consent_pending !== undefined ? [{ href: "/admin/player-registrations", label: "Waiting for guardian consent", value: queue.consent_pending }] : []),
    ...(queue.guardians !== undefined ? [{ href: "/admin/guardians", label: "Guardians to verify", value: queue.guardians }] : []),
    ...(typeof queue.safeguarding === "number" ? [{ href: "/admin/safeguarding", label: "Open safeguarding cases", value: queue.safeguarding }] : []),
  ];

  return (
    <div className="flex flex-col gap-6">
      <RouteReady />
      <WelcomeBanner
        eyebrow="Platform Admin · Overview"
        title={`Welcome, ${firstName}`}
        description="The live operating picture for Clearing+ HQ, counted from the real records."
      />

      {overview ? (
        <StatGrid>
          {stats.fees_month_to_date !== undefined ? <StatCard label="Registration fees" value={stats.fees_month_to_date} note="This month, paid fees" icon={Wallet} tone="success" /> : null}
          {stats.fees_week !== undefined ? <StatCard label="Fees this week" value={stats.fees_week} note="Paid fees" icon={CreditCard} tone="muted" /> : null}
          {stats.fees_12_months !== undefined ? <StatCard label="Fees, 12 months" value={stats.fees_12_months} note="Paid fees" icon={Receipt} tone="muted" /> : null}
          {stats.registered_players !== undefined ? <StatCard label="Registered players" value={stats.registered_players} note="Approved and in date" icon={Users} /> : null}
          {stats.new_players_this_month !== undefined ? <StatCard label="New this month" value={stats.new_players_this_month} note="Approved this month" icon={UserCheck} /> : null}
          {stats.open_guardian_invitations !== undefined ? <StatCard label="Open guardian invitations" value={stats.open_guardian_invitations} note="Not yet accepted" icon={UserCheck} tone="muted" /> : null}
          {stats.grassroots_fund_minor !== undefined ? <StatCard label="Grassroots fund" value={pounds(stats.grassroots_fund_minor)} note="5%, last 12 months" icon={Sprout} tone="success" /> : null}
        </StatGrid>
      ) : (
        <p role="status" className="rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">The numbers could not be loaded. Refresh the page to try again.</p>
      )}

      <Panel title="Action queue" description="Items waiting on your team right now.">
        {actionQueue.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nothing is waiting for you.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {actionQueue.map((item) => (
              <Link key={item.label} href={item.href as Route} className="flex items-center justify-between rounded-xl border border-slate-200/80 px-4 py-3 text-sm hover:bg-muted/50">
                <span>{item.label}</span>
                <span className="font-display text-lg font-bold text-primary">{item.value}</span>
              </Link>
            ))}
          </div>
        )}
        {audit || media ? (
          <p className="mt-4 text-xs text-muted-foreground">
            {audit ? `Audit log: ${audit.by_category.reduce((a, c) => a + c.count, 0)} events tracked. ` : null}
            {media ? `Media library: ${media.totals.count} assets.` : null}
          </p>
        ) : null}
      </Panel>
    </div>
  );
}
