"use client";

import { ShieldAlert } from "lucide-react";

import { ManagedList, StatusPill } from "@/components/portal-ui/managed-list";
import { PageHeader } from "@/components/portal-ui/page-header";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { circumventionSample } from "@/lib/preview/admin";

const TONES = {
  Open: "warning",
  Investigating: "soft",
  Closed: "success",
} as const;

export function CircumventionScreen() {
  const rows = circumventionSample;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Circumvention cases"
        description="Suspected direct approaches and off-platform contact. Sample queue for review — no enforcement backend in this prototype."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard
          label="Open cases"
          value={rows.filter((r) => r.status !== "Closed").length}
          icon={ShieldAlert}
        />
        <StatCard
          label="Investigating"
          value={rows.filter((r) => r.status === "Investigating").length}
          tone="muted"
        />
        <StatCard
          label="Closed"
          value={rows.filter((r) => r.status === "Closed").length}
          tone="success"
        />
        <StatCard
          label="Safeguarding lead"
          value="Alastair Reid"
          tone="muted"
        />
      </StatGrid>

      <ManagedList
        title="Case list"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.id} ${r.party} ${r.type}`}
        columns={[
          {
            key: "id",
            header: "Case",
            cell: (r) => <span className="font-medium">{r.id}</span>,
          },
          { key: "party", header: "Party", cell: (r) => r.party },
          { key: "type", header: "Type", cell: (r) => r.type },
          { key: "reported", header: "Reported", cell: (r) => r.reported },
          { key: "owner", header: "Owner", cell: (r) => r.owner },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={TONES} />,
          },
        ]}
        actions={() => [
          { label: "Open case" },
          { label: "Assign Alastair" },
          { label: "Close case" },
        ]}
      />
    </div>
  );
}
