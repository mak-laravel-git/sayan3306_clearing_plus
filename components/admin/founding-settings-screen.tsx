"use client";

import { BadgeCheck, Upload } from "lucide-react";

import { FoundingTable } from "@/components/admin/sample-tables";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { foundingClubsSample } from "@/lib/preview/admin";

export function FoundingSettingsScreen() {
  const confirmed = foundingClubsSample.filter(
    (row) => row.status === "Confirmed" || row.status === "Activated",
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Founding Club Settings"
        description="Founding Welfare roster, activate-by deadline 28 Jan 2027, licence credit and £100 Claim credit. CSV import is preview-only."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard
          label="Founding clubs"
          value={foundingClubsSample.length}
          icon={BadgeCheck}
        />
        <StatCard
          label="Confirmed / activated"
          value={confirmed}
          tone="success"
        />
        <StatCard
          label="Pending / invite sent"
          value={foundingClubsSample.length - confirmed}
          tone="muted"
        />
        <StatCard label="Activate by" value="28 Jan 2027" tone="muted" />
      </StatGrid>

      <Panel
        title="Import founding list"
        description="Upload a CSV of clubs. Preview only — no file is processed."
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2 flex-1">
            <Label htmlFor="founding-csv">CSV file</Label>
            <Input id="founding-csv" type="file" accept=".csv,text/csv" />
          </div>
          <Button
            type="button"
            onClick={() =>
              previewToast("CSV upload queued (preview — not processed)")
            }
          >
            <Upload data-icon="inline-start" aria-hidden /> Upload CSV
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Expected columns: Continent, Country, League, Club, Official email.
          Resend invite from the table actions.
        </p>
      </Panel>

      <FoundingTable rows={foundingClubsSample} />
    </div>
  );
}
