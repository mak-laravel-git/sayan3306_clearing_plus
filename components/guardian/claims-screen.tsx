"use client";

import { Bell, CheckCircle2, Handshake, Hourglass, MessageSquare, MoreHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { Stepper } from "@/components/portal-ui/stepper";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { claimStages, guardianClaims } from "@/lib/preview/guardian";

type Claim = (typeof guardianClaims)[number];

const stageVariant = {
  Submitted: "neutral",
  "PPM Review": "soft",
  Approved: "success",
  "Player Discussion": "warning",
  Trial: "soft",
  Placement: "success",
} as const;

export function GuardianClaimsScreen() {
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("all");
  const [detail, setDetail] = useState<Claim | null>(null);

  const filtered = useMemo(
    () => guardianClaims.filter((claim) => (stage === "all" || claim.stage === stage) && `${claim.id} ${claim.club}`.toLowerCase().includes(search.trim().toLowerCase())),
    [search, stage],
  );
  const pager = usePager(filtered, 5);
  const open = guardianClaims.filter((claim) => claim.stage !== "Placement");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Guardian"
        title="Claim Notifications"
        description="Every club claim involving your linked player, from submission to placement, with the player’s Accept, Hold or Decline and its deadline. Registration fee: paid on submission and fully refunded if not approved."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="All claims" value={guardianClaims.length} icon={Handshake} note="Involving your player" tone="muted" />
        <StatCard label="In progress" value={open.length} icon={Hourglass} note="Your PPM is handling these" tone="primary" />
        <StatCard label="Needs your say" value={guardianClaims.filter((claim) => claim.stage === "Player Discussion").length} icon={Bell} note="Family discussion stage" tone="muted" />
        <StatCard label="Placements" value={guardianClaims.length - open.length} icon={CheckCircle2} note="Confirmed" tone="success" />
      </StatGrid>

      <Panel title="Claims" flush>
        <div className="flex flex-col gap-4">
          <div className="px-5">
            <ListToolbar
              search={search}
              onSearchChange={(value) => {
                setSearch(value);
                pager.reset();
              }}
              placeholder="Search claim or club"
              filters={[
                {
                  id: "stage",
                  label: "Stage",
                  value: stage,
                  onChange: (value) => {
                    setStage(value);
                    pager.reset();
                  },
                  options: [{ value: "all", label: "All stages" }, ...claimStages.map((name) => ({ value: name, label: name }))],
                },
              ]}
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-5 text-xs tracking-wide text-muted-foreground uppercase">Club</TableHead>
                <TableHead className="hidden text-xs tracking-wide text-muted-foreground uppercase md:table-cell">Latest note</TableHead>
                <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">Stage</TableHead>
                <TableHead className="hidden text-xs tracking-wide text-muted-foreground uppercase md:table-cell">Updated</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {pager.slice.map((claim) => (
                <TableRow key={claim.id} className="cursor-pointer" onClick={() => setDetail(claim)}>
                  <TableCell className="px-5">
                    <PersonCell name={claim.club} subtitle={claim.id} />
                  </TableCell>
                  <TableCell className="hidden max-w-xs truncate text-muted-foreground md:table-cell">{claim.note}</TableCell>
                  <TableCell>
                    <Badge variant={stageVariant[claim.stage]}>{claim.stage}</Badge>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">{claim.updatedAt}</TableCell>
                  <TableCell onClick={(event) => event.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${claim.id}`}>
                          <MoreHorizontal aria-hidden />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => setDetail(claim)}>View progress</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => previewToast("Messaging the PPM")}>Message PPM</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {pager.slice.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="px-5 py-8 text-center text-sm text-muted-foreground">
                    No claims match these filters.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
          <TablePager pager={pager} noun="claims" />
        </div>
      </Panel>

      <Sheet open={detail !== null} onOpenChange={(next) => !next && setDetail(null)}>
        <SheetContent className="sm:max-w-lg">
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>
                  {detail.id} · {detail.club}
                </SheetTitle>
                <SheetDescription>Updated {detail.updatedAt}</SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-6 px-4">
                <Stepper steps={claimStages} current={claimStages.indexOf(detail.stage)} />
                <div className="rounded-lg bg-muted/60 p-4 text-sm leading-6">
                  <p className="font-semibold">Latest note</p>
                  <p className="text-muted-foreground">{detail.note}</p>
                </div>
                <Button onClick={() => previewToast("Messaging the PPM")}>
                  <MessageSquare data-icon="inline-start" aria-hidden /> Message PPM
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
