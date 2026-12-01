import { GrassrootsTable } from "@/components/admin/sample-tables";
import { Sprout } from "lucide-react";

import { PageHeader } from "@/components/portal-ui/page-header";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { requirePortal } from "@/lib/auth/dal";
import { grassrootsSample } from "@/lib/preview/admin";

export default async function Page() {
  await requirePortal("admin");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Give Back to Grassroots"
        description="5% of each paid Placement Fee allocated to the player’s nominated grassroots club (sample table)."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard
          label="Reinvested (12 months)"
          value="£10,865"
          icon={Sprout}
          tone="success"
        />
        <StatCard label="Recipients funded" value="4" />
        <StatCard label="This quarter" value="£3,120" tone="muted" />
        <StatCard label="Reinvestment rate" value="5.0%" tone="muted" />
      </StatGrid>

      <GrassrootsTable rows={grassrootsSample} />
    </div>
  );
}
