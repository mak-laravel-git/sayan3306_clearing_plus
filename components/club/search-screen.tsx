"use client";

import {
  BadgeCheck,
  Bookmark,
  BookmarkCheck,
  Handshake,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";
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
import { Card } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { searchPlayers as previewSearchPlayers, type SearchPlayer } from "@/lib/preview/club";

const searchPlayers = previewSearchPlayers.filter((player) => player.verified).map((player) => {
  const names = player.name.trim().split(/\s+/);
  const surname = names.length > 1 ? names.at(-1) : undefined;
  return { ...player, name: surname ? `${names[0]} ${surname[0]}.` : names[0] };
});

export function SearchScreen() {
  const [search, setSearch] = useState("");
  const [position, setPosition] = useState("all");
  const [foot, setFoot] = useState("all");
  const [academy, setAcademy] = useState("all");
  const [nationality, setNationality] = useState("all");
  const [tab, setTab] = useState("all");
  const [saved, setSaved] = useState<string[]>(["p1"]);
  const [detail, setDetail] = useState<SearchPlayer | null>(null);

  const filtered = useMemo(
    () =>
      searchPlayers.filter(
        (player) =>
          (position === "all" || player.position === position) &&
          (foot === "all" || player.foot === foot) &&
          (academy === "all" ||
            player.club.toLowerCase().includes(academy.toLowerCase())) &&
          (nationality === "all" || player.nation === nationality) &&
          (tab === "all" ||
            (tab === "u19" ? player.age <= 19 : player.age >= 20)) &&
          `${player.name} ${player.positions} ${player.club} ${player.nation}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      ),
    [search, position, foot, academy, nationality, tab],
  );
  const pager = usePager(filtered, 4);
  const toggle = (id: string) =>
    setSaved((current) =>
      current.includes(id)
        ? current.filter((entry) => entry !== id)
        : [...current, id],
    );
  const reset = pager.reset;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club · Player Search"
        title="Player Search"
        description="Club staff must go through the assigned PPM. Do not approach players directly."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard
          label="Players available"
          value={searchPlayers.length}
          icon={Users}
          note="Consented and visible"
          tone="muted"
        />
        <StatCard
          label="Verified"
          value={searchPlayers.filter((player) => player.verified).length}
          icon={BadgeCheck}
          note="ID and academy checked"
          tone="success"
        />
        <StatCard
          label="Shortlisted"
          value={saved.length}
          icon={Bookmark}
          note="Saved by your club"
          tone="primary"
        />
        <StatCard
          label="Matches shown"
          value={filtered.length}
          icon={SlidersHorizontal}
          note="With current filters"
          tone="muted"
        />
      </StatGrid>

      <Panel
        title="Find players"
        description="Search by name, position, club or nationality."
      >
        <div className="flex flex-col gap-5">
          <ListToolbar
            search={search}
            onSearchChange={(value) => {
              setSearch(value);
              reset();
            }}
            placeholder="Search players"
            tabs={{
              value: tab,
              onChange: (value) => {
                setTab(value);
                reset();
              },
              items: [
                { value: "all", label: "All ages" },
                { value: "u19", label: "Under 20" },
                { value: "o20", label: "20 and over" },
              ],
            }}
            filters={[
              {
                id: "position",
                label: "Position",
                value: position,
                onChange: (value) => {
                  setPosition(value);
                  reset();
                },
                options: [
                  { value: "all", label: "All positions" },
                  ...["Goalkeeper", "Defender", "Midfielder", "Forward"].map(
                    (name) => ({ value: name, label: name }),
                  ),
                ],
              },
              {
                id: "foot",
                label: "Foot",
                value: foot,
                onChange: (value) => {
                  setFoot(value);
                  reset();
                },
                options: [
                  { value: "all", label: "Either foot" },
                  { value: "Left", label: "Left" },
                  { value: "Right", label: "Right" },
                ],
              },
              {
                id: "academy",
                label: "Academy category",
                value: academy,
                onChange: (value) => {
                  setAcademy(value);
                  reset();
                },
                options: [
                  { value: "all", label: "Any academy" },
                  { value: "Category 1", label: "Category 1" },
                  { value: "Category 2", label: "Category 2" },
                  { value: "Academy", label: "Academy" },
                ],
              },
              {
                id: "nationality",
                label: "Nationality",
                value: nationality,
                onChange: (value) => {
                  setNationality(value);
                  reset();
                },
                options: [
                  { value: "all", label: "Any nationality" },
                  ...[
                    ...new Set(searchPlayers.map((player) => player.nation)),
                  ].map((nation) => ({
                    value: nation,
                    label: nation,
                  })),
                ],
              },
            ]}
          />

          <ul className="grid gap-4 md:grid-cols-2">
            {pager.slice.map((player) => (
              <li key={player.id}>
                <Card size="sm" className="gap-3">
                  <div className="flex items-start justify-between gap-3 px-(--card-spacing)">
                    <PersonCell
                      name={player.name}
                      size="lg"
                      subtitle={`${player.age} · ${player.nation} · ${player.foot} foot`}
                    />
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={
                        saved.includes(player.id)
                          ? "Remove from shortlist"
                          : "Add to shortlist"
                      }
                      onClick={() => toggle(player.id)}
                    >
                      {saved.includes(player.id) ? (
                        <BookmarkCheck className="text-primary" aria-hidden />
                      ) : (
                        <Bookmark aria-hidden />
                      )}
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 px-(--card-spacing)">
                    <Badge variant="soft">{player.positions}</Badge>
                    <Badge variant="neutral">{player.height}</Badge>
                    <Badge variant="neutral">{player.goals} goals</Badge>
                    {player.verified ? (
                      <Badge variant="success">Verified</Badge>
                    ) : (
                      <Badge variant="warning">In review</Badge>
                    )}
                  </div>
                  <p className="px-(--card-spacing) text-sm leading-6 text-muted-foreground">
                    {player.summary}
                  </p>
                  <div className="flex gap-2 px-(--card-spacing)">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setDetail(player)}
                    >
                      View profile
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => previewToast("Submitting a Claim")}
                    >
                      <Handshake data-icon="inline-start" aria-hidden /> Submit
                      Claim
                    </Button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
          {pager.slice.length === 0 ? (
            <p className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
              <Search className="size-4" aria-hidden /> No players match these
              filters.
            </p>
          ) : null}
          <TablePager pager={pager} noun="players" />
        </div>
      </Panel>

      <Sheet
        open={detail !== null}
        onOpenChange={(open) => !open && setDetail(null)}
      >
        <SheetContent>
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{detail.name}</SheetTitle>
                <SheetDescription>
                  {detail.positions} · {detail.club}
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-4 px-4 text-sm">
                <div className="relative overflow-hidden rounded-xl bg-muted/50 p-6 text-center">
                  <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-semibold tracking-wide text-foreground/15 uppercase rotate-[-18deg]">
                    Viewed by your club
                  </p>
                  <p className="relative font-semibold">{detail.name}</p>
                  <p className="relative text-xs text-muted-foreground">
                    Photo watermarked for this viewing club
                  </p>
                </div>
                <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-950 ring-1 ring-amber-200">
                  Do not approach this player directly. All contact goes through
                  the Player Placement Manager. Direct approaches breach the
                  Club Terms.
                </div>
                <p className="leading-6 text-muted-foreground">
                  {detail.summary}
                </p>
                <dl className="flex flex-col gap-3">
                  {[
                    ["Age", detail.age],
                    ["Nationality", detail.nation],
                    ["Preferred foot", detail.foot],
                    ["Height", detail.height],
                    ["Goals this season", detail.goals],
                    [
                      "Contract type options",
                      "Scholarship · Professional · Semi-professional",
                    ],
                  ].map(([label, value]) => (
                    <div
                      key={String(label)}
                      className="flex justify-between border-b border-slate-100 pb-3"
                    >
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="font-medium text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-xs text-muted-foreground">
                  Indicative Claim fields: proposed length and first-year
                  salary/value. Contact details stay hidden.
                </p>
              </div>
              <SheetFooter>
                <Button onClick={() => previewToast("Submitting a Claim")}>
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
