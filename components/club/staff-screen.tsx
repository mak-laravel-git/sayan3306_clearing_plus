"use client";

import { Building, MoreHorizontal, Plus, UserCheck, Users } from "lucide-react";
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { previewStaffDirectory, type PreviewStaffEntry } from "@/lib/preview/club";

export function StaffScreen() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [tab, setTab] = useState("all");
  const [detail, setDetail] = useState<PreviewStaffEntry | null>(null);

  const departments = [...new Set(previewStaffDirectory.map((person) => person.department))];
  const filtered = useMemo(
    () =>
      previewStaffDirectory.filter(
        (person) =>
          (department === "all" || person.department === department) &&
          (tab === "all" || person.status === tab) &&
          `${person.name} ${person.role}`.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search, department, tab],
  );
  const pager = usePager(filtered, 5);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club"
        title="Staff Management"
        description="The departmental contacts of your club, separate from who can sign in (see Team)."
        actions={
          <>
            <PreviewBadge />
            <Button onClick={() => previewToast("Adding staff")}>
              <Plus data-icon="inline-start" aria-hidden /> Add contact
            </Button>
          </>
        }
      />

      <StatGrid>
        <StatCard label="Staff contacts" value={previewStaffDirectory.length} icon={Users} note="In the directory" tone="muted" />
        <StatCard label="Active" value={previewStaffDirectory.filter((person) => person.status === "Active").length} icon={UserCheck} note="Available now" tone="success" />
        <StatCard label="Departments" value={departments.length} icon={Building} note="Across the club" tone="muted" />
        <StatCard label="Safeguarding" value={previewStaffDirectory.filter((person) => person.department === "Safeguarding").length} icon={UserCheck} note="Named welfare lead" tone="primary" />
      </StatGrid>

      <Panel title="Staff directory" description="Departmental contacts, separate from platform login access." flush>
        <div className="flex flex-col gap-4">
          <div className="px-5">
            <ListToolbar
              search={search}
              onSearchChange={(value) => {
                setSearch(value);
                pager.reset();
              }}
              placeholder="Search staff"
              tabs={{
                value: tab,
                onChange: (value) => {
                  setTab(value);
                  pager.reset();
                },
                items: [
                  { value: "all", label: "All", count: previewStaffDirectory.length },
                  { value: "Active", label: "Active" },
                  { value: "On leave", label: "On leave" },
                ],
              }}
              filters={[
                {
                  id: "department",
                  label: "Department",
                  value: department,
                  onChange: (value) => {
                    setDepartment(value);
                    pager.reset();
                  },
                  options: [{ value: "all", label: "All departments" }, ...departments.map((name) => ({ value: name, label: name }))],
                },
              ]}
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-5 text-xs tracking-wide text-muted-foreground uppercase">Person</TableHead>
                <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">Department</TableHead>
                <TableHead className="text-xs tracking-wide text-muted-foreground uppercase">Status</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {pager.slice.map((person) => (
                <TableRow key={person.id} className="cursor-pointer" onClick={() => setDetail(person)}>
                  <TableCell className="px-5">
                    <PersonCell name={person.name} subtitle={person.role} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">{person.department}</TableCell>
                  <TableCell>
                    <Badge variant={person.status === "Active" ? "success" : "neutral"}>{person.status}</Badge>
                  </TableCell>
                  <TableCell onClick={(event) => event.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${person.name}`}>
                          <MoreHorizontal aria-hidden />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => setDetail(person)}>View contact</DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => previewToast("Editing staff")}>Edit</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {pager.slice.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="px-5 py-8 text-center text-sm text-muted-foreground">
                    No staff match these filters.
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
          <TablePager pager={pager} noun="people" />
        </div>
      </Panel>

      <Sheet open={detail !== null} onOpenChange={(open) => !open && setDetail(null)}>
        <SheetContent>
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{detail.name}</SheetTitle>
                <SheetDescription>{detail.role}</SheetDescription>
              </SheetHeader>
              <dl className="flex flex-col gap-3 px-4 text-sm">
                {[
                  ["Department", detail.department],
                  ["Status", detail.status],
                  ["Email", `${detail.name.toLowerCase().replace(" ", ".")}@ashfordrovers.example`],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between border-b border-slate-100 pb-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
