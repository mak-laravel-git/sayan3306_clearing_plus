"use client";

import { Bookmark, BookmarkCheck, Briefcase, CalendarClock, MapPin, Send, Users } from "lucide-react";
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
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { jobBoard, type JobBoardEntry } from "@/lib/preview/player";

const TYPE_VARIANT = { Trial: "soft", Scholarship: "success", Contract: "warning" } as const;

export function JobsScreen() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [level, setLevel] = useState("all");
  const [saved, setSaved] = useState<string[]>(["job-2"]);
  const [detail, setDetail] = useState<JobBoardEntry | null>(null);

  const levels = [...new Set(jobBoard.map((job) => job.level))];
  const filtered = useMemo(
    () =>
      jobBoard.filter(
        (job) =>
          (type === "all" || job.type === type) &&
          (level === "all" || job.level === level) &&
          `${job.role} ${job.club} ${job.location}`.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search, type, level],
  );
  const pager = usePager(filtered, 4);
  const toggle = (id: string) => setSaved((current) => (current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Available Jobs"
        description="Roles published for Job+ players. Reviewed by your Job+ Placement Manager. Ask your JPM to put you forward — there is no public one-click apply."
        actions={<PreviewBadge />}
      />

      <StatGrid>
        <StatCard label="Open roles" value={jobBoard.length} icon={Briefcase} note="Matched to your profile" tone="muted" />
        <StatCard label="Saved" value={saved.length} icon={Bookmark} note="Kept for later" tone="primary" />
        <StatCard label="Trials" value={jobBoard.filter((job) => job.type === "Trial").length} icon={Users} note="Club trial invitations" tone="muted" />
        <StatCard label="Closing soon" value={2} icon={CalendarClock} note="Within 14 days" tone="success" />
      </StatGrid>

      <Panel title="Open roles" description="Search the board and ask your PPM to put you forward.">
        <div className="flex flex-col gap-5">
          <ListToolbar
            search={search}
            onSearchChange={(value) => {
              setSearch(value);
              pager.reset();
            }}
            placeholder="Search role, club or city"
            filters={[
              {
                id: "type",
                label: "Type",
                value: type,
                onChange: (value) => {
                  setType(value);
                  pager.reset();
                },
                options: [
                  { value: "all", label: "All types" },
                  { value: "Trial", label: "Trial" },
                  { value: "Scholarship", label: "Scholarship" },
                  { value: "Contract", label: "Contract" },
                ],
              },
              {
                id: "level",
                label: "Level",
                value: level,
                onChange: (value) => {
                  setLevel(value);
                  pager.reset();
                },
                options: [{ value: "all", label: "All levels" }, ...levels.map((name) => ({ value: name, label: name }))],
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {pager.slice.map((job) => (
              <Card key={job.id} size="sm" className="gap-3">
                <div className="flex items-start justify-between gap-3 px-(--card-spacing)">
                  <PersonCell name={job.club} subtitle={job.role} />
                  <div className="flex items-center gap-1">
                    <Badge variant={TYPE_VARIANT[job.type]}>{job.type}</Badge>
                    <Button variant="ghost" size="icon-sm" aria-label={saved.includes(job.id) ? "Remove from saved" : "Save role"} onClick={() => toggle(job.id)}>
                      {saved.includes(job.id) ? <BookmarkCheck className="text-primary" aria-hidden /> : <Bookmark aria-hidden />}
                    </Button>
                  </div>
                </div>
                <p className="px-(--card-spacing) text-sm leading-6 text-muted-foreground">{job.summary}</p>
                <div className="flex flex-wrap items-center justify-between gap-3 px-(--card-spacing) pt-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3.5" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="size-3.5" />
                      {job.level}
                    </span>
                    <span>Posted {job.posted}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => setDetail(job)}>
                      Details
                    </Button>
                    <Button size="sm" onClick={() => previewToast("Asking your JPM about this role")}>
                      <Send data-icon="inline-start" aria-hidden /> Ask my JPM about this role
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          {pager.slice.length === 0 ? <p className="py-8 text-center text-sm text-muted-foreground">No roles match these filters.</p> : null}
          <TablePager pager={pager} noun="roles" />
        </div>
      </Panel>

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetail(null)}>
        <SheetContent>
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{detail.role}</SheetTitle>
                <SheetDescription>
                  {detail.club} · {detail.location}
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-5 px-4 text-sm">
                <div className="flex gap-2">
                  <Badge variant={TYPE_VARIANT[detail.type]}>{detail.type}</Badge>
                  <Badge variant="neutral">{detail.level}</Badge>
                </div>
                <p className="leading-6 text-muted-foreground">{detail.summary}</p>
                <dl className="flex flex-col gap-3">
                  <div className="flex justify-between border-b border-slate-100 pb-3">
                    <dt className="text-muted-foreground">Places available</dt>
                    <dd className="font-medium">{detail.spots}</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-3">
                    <dt className="text-muted-foreground">Closes</dt>
                    <dd className="font-medium">{detail.deadline}</dd>
                  </div>
                </dl>
                <div>
                  <p className="mb-2 font-semibold">Requirements</p>
                  <ul className="flex list-disc flex-col gap-1.5 pl-5 text-muted-foreground">
                    {detail.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <SheetFooter>
                <Button onClick={() => previewToast("Asking your JPM about this role")}>
                  <Send data-icon="inline-start" aria-hidden /> Ask my JPM about this role
                </Button>
              </SheetFooter>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
