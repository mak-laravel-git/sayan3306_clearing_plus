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
        description="5% of each paid Player Placement Fee, per placement, to the grassroots club the player nominated (sample table)."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard
          label="Allocated (12 months)"
          value="£525"
          icon={Sprout}
          tone="success"
        />
        <StatCard label="Recipients" value="3" />
        <StatCard label="Pending payment" value="£150" tone="muted" />
        <StatCard label="Reinvestment rate" value="5.0%" tone="muted" />
      </StatGrid>

      <GrassrootsTable rows={grassrootsSample} />
    </div>
  );
}
