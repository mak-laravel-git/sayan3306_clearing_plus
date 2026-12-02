import type { Route } from "next";
import {
  Briefcase,
  Building2,
  CreditCard,
  Handshake,
  Receipt,
  Sprout,
  Trophy,
  Users,
} from "lucide-react";

import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { RouteReady } from "@/components/transitions/route-ready";
import {
  DonutChartPanel,
  TrendChartPanel,
} from "@/components/portal-ui/chart-panel";
import { Panel } from "@/components/portal-ui/panel";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { StatCard } from "@/components/portal-ui/stat-card";
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner";
import type { ChartConfig } from "@/components/ui/chart";
import { getStatsOrNull } from "@/lib/admin/stats";
import { getCurrentUser, hasPermission } from "@/lib/auth/dal";
import {
  overviewMixSample,
  overviewRevenueTrendSample,
} from "@/lib/preview/admin";

const trendConfig = {
  revenue: { label: "Revenue", color: "var(--primary)" },
} satisfies ChartConfig;
const mixConfig = Object.fromEntries(
  overviewMixSample.map((row) => [row.label, { label: row.label }]),
) satisfies ChartConfig;

const actionQueue = [
  {
    href: "/admin/player-registrations",
    label: "Player verifications",
    value: "18",
  },
  {
    href: "/admin/guardian-links",
    label: "Guardian consents pending",
    value: "3",
  },
  { href: "/admin/clubs", label: "Club verifications", value: "2" },
  { href: "/admin/employers", label: "Employer verifications", value: "2" },
  { href: "/admin/video-moderation", label: "Videos to moderate", value: "7" },
  { href: "/admin/safeguarding", label: "Open safeguarding cases", value: "1" },
];

export default async function AdminDashboardPage() {
  const user = await getCurrentUser();
  const canAudit =
    user !== null && hasPermission(user, "application.audit.view");
  const canMedia = user !== null && hasPermission(user, "media.manage");
  const firstName = user?.name.trim().split(/\s+/)[0] || "Admin";

  const [audit, media] = await Promise.all([
    canAudit ? getStatsOrNull("audit") : null,
    canMedia ? getStatsOrNull("media") : null,
  ]);

  return (
    <div className="flex flex-col gap-6">
      <RouteReady />
      <WelcomeBanner
        eyebrow="Platform Admin · KPI Overview"
        title={`Welcome, ${firstName}`}
        description="Players, clubs, claims, Job+ hires and revenue — the operating picture for Clearing+ HQ."
      />

      <StatGrid>
        <StatCard
          label="Player registration fees"
          value="£48.2k"
          note="MTD · admin fee revenue"
          icon={Users}
        />
        <StatCard
          label="Verified clubs"
          value="148"
          note="▲ 12 new"
          icon={Building2}
        />
        <StatCard
          label="Active claims"
          value="63"
          note="9 awaiting PPM review"
          icon={Handshake}
        />
        <StatCard
          label="Job+ hires (MTD)"
          value="9"
          note="▲ 1 vs last month"
          icon={Briefcase}
        />
        <StatCard
          label="Revenue (12 months)"
          value="£218k"
          note="Clearing+ + Job+"
          icon={Receipt}
          tone="success"
        />
        <StatCard
          label="Football placements"
          value="41"
          note="▲ 3 this quarter"
          icon={Trophy}
        />
        <StatCard
          label="Grassroots fund"
          value="£10,865"
          note="5% reinvestment, 12 months"
          icon={Sprout}
          tone="success"
        />
        <StatCard
          label="GBP payments settled"
          value="£2,430"
          note="This week"
          icon={CreditCard}
          tone="muted"
        />
      </StatGrid>

      <SplitGrid>
        <TrendChartPanel
          title="Platform revenue"
          description="Clearing+ and Job+ combined, last 6 months"
          data={overviewRevenueTrendSample}
          config={trendConfig}
          dataKey="revenue"
        />
        <DonutChartPanel
          title="Revenue mix"
          description="Share by source"
          data={overviewMixSample}
          config={mixConfig}
          dataKey="value"
          nameKey="label"
        />
      </SplitGrid>

      <Panel
        title="Action queue"
        description="Items waiting on your team right now."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {actionQueue.map((item) => (
            <Link
              key={item.href}
              href={item.href as Route}
              className="flex items-center justify-between rounded-xl border border-slate-200/80 px-4 py-3 text-sm hover:bg-muted/50"
            >
              <span>{item.label}</span>
              <span className="font-display text-lg font-bold text-primary">
                {item.value}
              </span>
            </Link>
          ))}
        </div>
        {audit || media ? (
          <p className="mt-4 text-xs text-muted-foreground">
            {audit
              ? `Audit log: ${audit.by_category.reduce((a, c) => a + c.count, 0)} events tracked. `
              : null}
            {media ? `Media library: ${media.totals.count} assets.` : null}
          </p>
        ) : null}
      </Panel>
    </div>
  );
}
