"use client";

import { Inbox } from "lucide-react";

import { ManagedList, StatusPill } from "@/components/portal-ui/managed-list";
import { PageHeader } from "@/components/portal-ui/page-header";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { registerInterestSample } from "@/lib/preview/admin";

const TONES = {
  New: "warning",
  Contacted: "soft",
  Converted: "success",
} as const;

export function RegisterInterestScreen() {
  const rows = registerInterestSample;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Register Interest"
        description="Inbound interest from the public site. Preview list only — no CRM sync."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Submissions" value={rows.length} icon={Inbox} />
        <StatCard
          label="New"
          value={rows.filter((r) => r.status === "New").length}
          tone="muted"
        />
        <StatCard
          label="Contacted"
          value={rows.filter((r) => r.status === "Contacted").length}
          tone="muted"
        />
        <StatCard
          label="Converted"
          value={rows.filter((r) => r.status === "Converted").length}
          tone="success"
        />
      </StatGrid>

      <ManagedList
        title="Interest inbox"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.name} ${r.email} ${r.interest}`}
        columns={[
          {
            key: "name",
            header: "Name",
            cell: (r) => <PersonCell name={r.name} subtitle={r.email} />,
          },
          { key: "interest", header: "Interest", cell: (r) => r.interest },
          { key: "submitted", header: "Submitted", cell: (r) => r.submitted },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={TONES} />,
          },
        ]}
        actions={() => [
          { label: "Mark contacted" },
          { label: "Convert to account" },
        ]}
      />
    </div>
  );
}
