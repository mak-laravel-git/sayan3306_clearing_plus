"use client";

import { Eye, EyeOff, ShieldCheck, ShieldQuestion, Users } from "lucide-react";
import { useMemo, useState } from "react";

import { ConsentActions } from "@/components/guardian/consent-actions";
import { formatDate } from "@/components/portal-ui/format";
import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { SampleBadge } from "@/components/portal-ui/sample-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { DataTable } from "@/components/portal-ui/data-table";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import type { GuardedPlayer } from "@/lib/account/api";
import { consentHistory, consentScopes, sampleGuardedPlayers } from "@/lib/preview/guardian";

export function ConsentScreen({ players }: { players: GuardedPlayer[] }) {
  const sample = players.length === 0;
  const rows = sample ? sampleGuardedPlayers : players;
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [detail, setDetail] = useState<GuardedPlayer | null>(null);

  const filtered = useMemo(
    () =>
      rows.filter(
        (player) => (tab === "all" || (tab === "given" ? player.consent_given : !player.consent_given)) && player.name.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [rows, search, tab],
  );
  const pager = usePager(filtered, 4);
  const given = rows.filter((player) => player.consent_given).length;
  const historyPager = usePager(consentHistory, 4);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Guardian · Consent"
        title="Guardian Consent"
        description="Approve what verified clubs can see. Under-18 visibility and Job+ opt-in always need your say. You can withdraw at any time and the profile is hidden at once."
        actions={sample ? <SampleBadge /> : undefined}
      />

      <StatGrid>
        <StatCard label="Linked players" value={rows.length} icon={Users} note="Under your guardianship" tone="muted" />
        <StatCard label="Consent given" value={given} icon={ShieldCheck} note="Profiles can be shown" tone="success" />
        <StatCard label="Action needed" value={rows.length - given} icon={ShieldQuestion} note="Hidden from clubs" tone="primary" />
        <StatCard label="Visible to clubs" value={rows.filter((player) => player.visible).length} icon={Eye} note="After platform checks" tone="muted" />
      </StatGrid>

      <SplitGrid>
        <div className="flex flex-col gap-4">
          <ListToolbar
            search={search}
            onSearchChange={(value) => {
              setSearch(value);
              pager.reset();
            }}
            placeholder="Search players"
            tabs={{
              value: tab,
              onChange: (value) => {
                setTab(value);
                pager.reset();
              },
              items: [
                { value: "all", label: "All", count: rows.length },
                { value: "given", label: "Consent given", count: given },
                { value: "needed", label: "Action needed", count: rows.length - given },
              ],
            }}
          />
          {pager.slice.map((player) => (
            <Card key={player.id} size="sm" className="gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 px-(--card-spacing)">
                <PersonCell name={player.name} subtitle={`Linked ${formatDate(player.linked_at)}`} size="lg" />
                <Badge variant={player.consent_given ? "success" : "warning"}>{player.consent_given ? "Approved" : "Action needed"}</Badge>
              </div>
              <div className="mx-(--card-spacing) flex items-center justify-between gap-4 rounded-lg bg-muted/60 px-4 py-3 text-sm">
                <span className="flex items-center gap-2">
                  {player.visible ? <Eye className="size-4" aria-hidden /> : <EyeOff className="size-4" aria-hidden />} Profile visibility
                </span>
                <span className="font-semibold">{player.visible ? "Visible to clubs" : "Hidden"}</span>
              </div>
              <div className="flex justify-end gap-2 px-(--card-spacing)">
                <Button size="sm" variant="ghost" onClick={() => setDetail(player)}>
                  Manage scope
                </Button>
                {sample ? (
                  <Button size="sm" variant={player.consent_given ? "outline" : "default"} onClick={() => previewToast("Changing consent")}>
                    {player.consent_given ? "Withdraw consent" : "Give consent"}
                  </Button>
                ) : (
                  <ConsentActions playerId={player.id} consentGiven={player.consent_given} />
                )}
              </div>
            </Card>
          ))}
          {pager.slice.length === 0 ? <p className="py-8 text-center text-sm text-muted-foreground">No players match these filters.</p> : null}
          <TablePager pager={pager} noun="players" />
        </div>

        <Panel title="What consent covers" description="Applies to every linked player.">
          <ul className="flex flex-col gap-4">
            {consentScopes.map((scope) => (
              <li key={scope.id} className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{scope.label}</p>
                  <p className="text-xs leading-5 text-muted-foreground">{scope.description}</p>
                </div>
                <Switch defaultChecked={scope.enabled} aria-label={scope.label} onCheckedChange={() => previewToast("Changing consent scope")} />
              </li>
            ))}
          </ul>
        </Panel>
      </SplitGrid>

      <Panel title="Consent history" description="A record of every decision, kept for safeguarding." flush>
        <div className="flex flex-col gap-4">
          <DataTable
            columns={[
              { key: "date", header: "Date", cell: (row) => <span className="text-muted-foreground">{row.date}</span> },
              { key: "player", header: "Player", cell: (row) => <PersonCell name={row.player} size="sm" /> },
              { key: "action", header: "Decision", cell: (row) => row.action },
              { key: "by", header: "By", align: "right", cell: (row) => <span className="text-muted-foreground">{row.by}</span> },
            ]}
            rows={historyPager.slice}
            rowKey={(row) => String(row.id)}
          />
          <TablePager pager={historyPager} noun="entries" />
        </div>
      </Panel>

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetail(null)}>
        <SheetContent>
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{detail.name}</SheetTitle>
                <SheetDescription>Choose what clubs may see for this player.</SheetDescription>
              </SheetHeader>
              <ul className="flex flex-col gap-4 px-4">
                {consentScopes.map((scope) => (
                  <li key={scope.id} className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{scope.label}</p>
                      <p className="text-xs leading-5 text-muted-foreground">{scope.description}</p>
                    </div>
                    <Switch defaultChecked={scope.enabled && detail.consent_given} aria-label={scope.label} onCheckedChange={() => previewToast("Changing consent scope")} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
