"use client";

import { Flag, MessageSquareWarning, ShieldAlert } from "lucide-react";
import { useState } from "react";

import { ManagedList, StatusPill } from "@/components/portal-ui/managed-list";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ppmFlaggedMessagesSample } from "@/lib/preview/ppm";

const FLAG_TONES = {
  Open: "warning",
  Reviewed: "success",
  Escalated: "destructive",
} as const;

export function FlaggedMessagesScreen({ eyebrow = "Placement Manager" }: { eyebrow?: string }) {
  const [monitored, setMonitored] = useState(true);
  const rows = ppmFlaggedMessagesSample;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={eyebrow}
        title="Flagged Messages"
        description="Messages caught by monitoring for circumvention, safeguarding or off-platform contact. Sample rows only."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Flagged" value={rows.length} icon={Flag} />
        <StatCard
          label="Open"
          value={rows.filter((r) => r.status === "Open").length}
          icon={MessageSquareWarning}
          tone="muted"
        />
        <StatCard
          label="Escalated"
          value={rows.filter((r) => r.status === "Escalated").length}
          icon={ShieldAlert}
          tone="muted"
        />
        <StatCard
          label="Monitoring"
          value={monitored ? "On" : "Off"}
          tone={monitored ? "success" : "muted"}
        />
      </StatGrid>

      <Panel
        title="Monitored channel"
        description="Turn monitoring on or off for club and employer threads you own (preview toggle)."
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <Label htmlFor="monitored-channel">Monitored channel</Label>
            <p className="text-sm text-muted-foreground">
              When on, keywords that suggest direct approach or off-platform
              contact are flagged.
            </p>
          </div>
          <Switch
            id="monitored-channel"
            checked={monitored}
            onCheckedChange={(value) => {
              setMonitored(value);
              previewToast(
                value ? "Monitoring on (preview)" : "Monitoring off (preview)",
              );
            }}
          />
        </div>
      </Panel>

      <ManagedList
        title="Flagged inbox"
        rows={rows}
        rowKey={(r) => r.id}
        searchText={(r) => `${r.id} ${r.from} ${r.snippet} ${r.reason}`}
        searchPlaceholder="Search flagged messages"
        columns={[
          {
            key: "id",
            header: "Flag",
            cell: (r) => <span className="font-medium">{r.id}</span>,
          },
          { key: "from", header: "From", cell: (r) => r.from },
          { key: "channel", header: "Channel", cell: (r) => r.channel },
          {
            key: "snippet",
            header: "Snippet",
            cell: (r) => (
              <span className="line-clamp-2 max-w-xs text-muted-foreground">
                {r.snippet}
              </span>
            ),
          },
          { key: "reason", header: "Reason", cell: (r) => r.reason },
          { key: "flaggedAt", header: "Flagged", cell: (r) => r.flaggedAt },
          {
            key: "status",
            header: "Status",
            cell: (r) => <StatusPill status={r.status} tones={FLAG_TONES} />,
          },
        ]}
        actions={() => [
          { label: "Mark reviewed" },
          { label: "Escalate to safeguarding" },
          { label: "Open thread" },
        ]}
      />
    </div>
  );
}
