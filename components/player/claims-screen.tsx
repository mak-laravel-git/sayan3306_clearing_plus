"use client";

import { CheckCircle2, Handshake, Hourglass, MessageSquare, MoreHorizontal } from "lucide-react";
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
import { claimNotes, claimPipeline, myClaims, type ClaimStage, type PlayerClaim } from "@/lib/preview/player";

const STAGE_BADGE: Record<ClaimStage, "soft" | "warning" | "success" | "neutral"> = {
  Submitted: "neutral",
  "PPM Review": "warning",
  Approved: "success",
  Discussion: "soft",
  "Trial & Club Negotiations": "soft",
  Placement: "success",
};

const DECISION_BADGE: Record<NonNullable<(typeof myClaims)[number]["decision"]>, "success" | "warning" | "destructive"> = {
  Accepted: "success",
  "Held — up to 7 days": "warning",
  Declined: "destructive",
};

export function ClaimsScreen() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [detail, setDetail] = useState<PlayerClaim | null>(null);

  const active = myClaims.filter((claim) => claim.stage !== "Placement");
  const filtered = useMemo(
    () =>
      myClaims.filter(
        (claim) =>
          (tab === "all" || (tab === "active" ? claim.stage !== "Placement" : claim.stage === "Placement")) &&
          `${claim.id} ${claim.club} ${claim.role}`.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search, tab],
  );
  const pager = usePager(filtered, 5);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="My Claims"
        description="Every club interest is mediated by your PPM. You decide with them (Accept, Hold or Decline within 14 days, with one Hold of up to 7 days), and clubs never message you directly."
        actions={
          <>
            <PreviewBadge />
            <Button onClick={() => previewToast("Messaging your PPM")}>
              <MessageSquare data-icon="inline-start" aria-hidden /> Message PPM
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard label="Total claims" value={myClaims.length} icon={Handshake} note="Since you joined" tone="muted" />
        <StatCard label="Active" value={active.length} icon={Hourglass} note="In progress with your PPM" tone="primary" />
        <StatCard
          label="Trial & negotiations"
          value={myClaims.filter((claim) => claim.stage === "Trial & Club Negotiations").length}
          icon={CheckCircle2}
          note="Booked or under way"
          tone="muted"
        />
        <StatCard label="Placements" value={myClaims.length - active.length} icon={CheckCircle2} note="Confirmed with a club" tone="success" />
      </StatGrid>

      <Panel title="Pipeline" description="Your most recent active claims, from submission to placement.">
        <div className="flex flex-col gap-4">
          {active.slice(0, 2).map((claim) => (
            <div key={claim.id} className="flex flex-col gap-4 rounded-xl border border-slate-200/80 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold">
                  {claim.id} · {claim.club}
                </p>
                <span className="text-xs text-muted-foreground">{claim.role}</span>
              </div>
              <Stepper steps={claimPipeline} current={claimPipeline.indexOf(claim.stage)} />
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="All claims" flush>
        <div className="flex flex-col gap-4">
          <div className="px-5">
            <ListToolbar
              search={search}
              onSearchChange={(value) => {
                setSearch(value);
                pager.reset();
              }}
              placeholder="Search claim, club or role"
              tabs={{
                value: tab,
                onChange: (value) => {
                  setTab(value);
                  pager.reset();
                },
                items: [
                  { value: "all", label: "All", count: myClaims.length },
                  { value: "active", label: "Active", count: active.length },
                  { value: "done", label: "Placed", count: myClaims.length - active.length },
                ],
              }}
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-5 text-xs tracking-wide text-muted-foreground uppercase">Club</TableHead>
                <TableHead className="hidden text-xs tracking-wide text-muted-foreground uppercase md:table-cell">Role</TableHead>
                <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">Stage</TableHead>
                <TableHead className="hidden text-xs tracking-wide text-muted-foreground uppercase md:table-cell">Decision</TableHead>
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
                  <TableCell className="hidden text-muted-foreground md:table-cell">{claim.role}</TableCell>
                  <TableCell>
                    <Badge variant={STAGE_BADGE[claim.stage]}>{claim.stage}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {claim.decision ? (
                      <Badge variant={DECISION_BADGE[claim.decision]}>{claim.decision}</Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">Pending PPM</span>
                    )}
                    {claim.decisionDeadline ? <p className="mt-1 text-xs text-muted-foreground">{claim.decisionDeadline}</p> : null}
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
                        <DropdownMenuItem onSelect={() => previewToast("Messaging your PPM")}>Message my PPM</DropdownMenuItem>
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

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetail(null)}>
        <SheetContent className="sm:max-w-lg">
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>
                  {detail.id} · {detail.club}
                </SheetTitle>
                <SheetDescription>{detail.role}</SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-6 px-4">
                <Stepper steps={claimPipeline} current={claimPipeline.indexOf(detail.stage)} />
                <div className="rounded-lg bg-muted/60 p-4 text-sm leading-6">
                  <p className="font-semibold">Where this stands</p>
                  <p className="text-muted-foreground">{claimNotes[detail.id] ?? "Your PPM will update you here."}</p>
                </div>
                <Button onClick={() => previewToast("Messaging your PPM")}>
                  <MessageSquare data-icon="inline-start" aria-hidden /> Message my PPM
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
