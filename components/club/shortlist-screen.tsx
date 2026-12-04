"use client";

import { Eye, Handshake, MoreHorizontal, StickyNote, Trash2, Users } from "lucide-react";
import { useMemo, useState } from "react";

import { ListToolbar } from "@/components/portal-ui/list-toolbar";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { TablePager, usePager } from "@/components/portal-ui/table-pager";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { previewShortlist, type PreviewShortlistEntry } from "@/lib/preview/club";
import { clubPlayerLabel } from "@/lib/clubs/player-label";

export function ShortlistScreen() {
  const [rows, setRows] = useState(previewShortlist);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [detail, setDetail] = useState<PreviewShortlistEntry | null>(null);

  const filtered = useMemo(
    () =>
      rows.filter(
        (row) =>
          (tab === "all" || (tab === "trial" ? row.note.includes("Claim submitted") : !row.note.includes("Claim submitted"))) &&
          `${clubPlayerLabel(row.name, row.claimApproved)} ${row.positions} ${row.note}`.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [rows, search, tab],
  );
  const pager = usePager(filtered, 5);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club"
        title="Shortlisted Players"
        description="Players your club is tracking. Add notes, then submit a Claim when you are ready."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Shortlisted" value={rows.length} icon={Users} note="Across all positions" tone="muted" />
        <StatCard label="Claim submitted" value={rows.filter((row) => row.note.includes("Claim submitted")).length} icon={Handshake} note="Handled by your PPM" tone="success" />
        <StatCard label="Awaiting PPM" value={rows.filter((row) => row.note.includes("PPM")).length} icon={Eye} note="Review in progress" tone="muted" />
        <StatCard label="Watching" value={rows.filter((row) => row.note.includes("Watching")).length} icon={StickyNote} note="Next window" tone="primary" />
      </StatGrid>

      <Panel title="Your shortlist" flush>
        <div className="flex flex-col gap-4">
          <div className="px-5">
            <ListToolbar
              search={search}
              onSearchChange={(value) => {
                setSearch(value);
                pager.reset();
              }}
              placeholder="Search shortlist"
              tabs={{
                value: tab,
                onChange: (value) => {
                  setTab(value);
                  pager.reset();
                },
                items: [
                  { value: "all", label: "All", count: rows.length },
                  { value: "trial", label: "Claim submitted", count: rows.filter((row) => row.note.includes("Claim submitted")).length },
                  { value: "other", label: "Other", count: rows.filter((row) => !row.note.includes("Claim submitted")).length },
                ],
              }}
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-5 text-xs tracking-wide text-muted-foreground uppercase">Player</TableHead>
                <TableHead className="hidden md:table-cell text-xs tracking-wide text-muted-foreground uppercase">Positions</TableHead>
                <TableHead className="hidden md:table-cell text-xs tracking-wide text-muted-foreground uppercase">Added</TableHead>
                <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">Status</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {pager.slice.map((row) => (
                <TableRow key={row.id} className="cursor-pointer" onClick={() => setDetail(row)}>
                  <TableCell className="px-5">
                    <PersonCell name={clubPlayerLabel(row.name, row.claimApproved)} subtitle={`${row.age} · ${row.nation}`} />
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{row.positions}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{row.addedOn}</TableCell>
                  <TableCell>
                    <Badge variant={row.note.includes("Claim submitted") ? "success" : row.note.includes("PPM") ? "warning" : "neutral"}>{row.note}</Badge>
                  </TableCell>
                  <TableCell onClick={(event) => event.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${clubPlayerLabel(row.name, row.claimApproved)}`}>
                          <MoreHorizontal aria-hidden />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => setDetail(row)}>Open notes</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => previewToast("Submitting a Claim")}>Submit Claim</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onSelect={() => setRows((current) => current.filter((entry) => entry.id !== row.id))}>
                          <Trash2 aria-hidden /> Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {pager.slice.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="px-5 py-8 text-center text-sm text-muted-foreground">
                    No players on the shortlist match these filters.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
          <TablePager pager={pager} noun="players" />
        </div>
      </Panel>

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetail(null)}>
        <SheetContent>
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{clubPlayerLabel(detail.name, detail.claimApproved)}</SheetTitle>
                <SheetDescription>
                  {detail.positions} · added {detail.addedOn}
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-3 px-4">
                <p className="text-sm font-semibold">Scouting notes</p>
                <Textarea rows={6} defaultValue={`${detail.note}. Strong ${detail.foot.toLowerCase()}-footed option; review again after the next fixture.`} />
              </div>
              <SheetFooter>
                <Button onClick={() => previewToast("Saving notes")}>Save notes</Button>
                <Button variant="outline" onClick={() => previewToast("Submitting a Claim")}>
                  Submit Claim
                </Button>
              </SheetFooter>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
