"use client";

import { Building2, CheckCircle2, Clock, FileDown, Link2, MailCheck, ShieldAlert, ShieldCheck, Trash2, UserCheck, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import {
  addAssignmentAction,
  completeExportAction,
  decideEmployerAction,
  endAssignmentAction,
  findAssignmentOptionsAction,
  updateSafeguardingAction,
} from "@/app/(admin)/admin/queue-actions";
import { formatDate } from "@/components/portal-ui/format";
import { ManagedList, StatusPill, type RowAction } from "@/components/portal-ui/managed-list";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PersonCell } from "@/components/portal-ui/person-cell";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { SampleBadge } from "@/components/portal-ui/sample-badge";
import { StatCard } from "@/components/portal-ui/stat-card";
import { StatGrid } from "@/components/portal-ui/stat-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { safeguardingCategories } from "@/lib/account/safeguarding";
import type { AdminDataRequest, AdminEmployer, AdminGuardianLink, AdminSafeguarding, AssignmentKind, AssignmentOption, PpmAssignmentRow } from "@/lib/account/api";

type Result = { ok: boolean; message: string };

function useRun() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function run(work: () => Promise<Result>) {
    startTransition(async () => {
      const result = await work();
      if (result.ok) {
        toast.success(result.message);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  return { pending, run };
}

const fmt = (value: string | null) => (value ? formatDate(value) : "—");

const titleCase = (value: string) => value.replace(/_/g, " ").replace(/^\w/, (char) => char.toUpperCase());

/** A dialog asking for a written reason before a decision (reject, suspend, close). */
function ReasonDialog({
  open,
  title,
  description,
  label,
  confirm,
  minLength,
  onClose,
  onSubmit,
}: {
  open: boolean;
  title: string;
  description: string;
  label: string;
  confirm: string;
  minLength: number;
  onClose: () => void;
  onSubmit: (reason: string) => void;
}) {
  const [reason, setReason] = useState("");
  const valid = reason.trim().length >= minLength;

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? null : onClose())}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="reason">{label}</FieldLabel>
          <Textarea id="reason" rows={4} value={reason} onChange={(event) => setReason(event.target.value)} />
        </Field>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            disabled={!valid}
            onClick={() => {
              onSubmit(reason.trim());
              setReason("");
            }}
          >
            {confirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const GUARDIAN_TONES = { Accepted: "success", Pending: "warning", Expired: "neutral" } as const;

export function GuardianLinksTable({ links, preview }: { links: AdminGuardianLink[]; preview: boolean }) {
  const accepted = links.filter((link) => link.status === "accepted");
  const verified = accepted.filter((link) => link.guardian_verified).length;
  const pendingCount = links.filter((link) => link.status === "pending").length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="People & verification"
        title="Guardian consent"
        description="Who says they are whose guardian, and whether the guardian email is verified. Nothing to approve here: this is for looking and for safeguarding checks."
        actions={
          <>
            {preview ? <SampleBadge /> : null}
            <Button variant="outline" onClick={() => previewToast("Export")}>
              <FileDown /> Export CSV
            </Button>
          </>
        }
      />
      <StatGrid>
        <StatCard label="Guardian links" value={links.length} note="All time" icon={Link2} tone="muted" />
        <StatCard label="Accepted" value={accepted.length} note={`${links.length ? Math.round((accepted.length / links.length) * 100) : 0}% of invitations`} icon={UserCheck} tone="success" />
        <StatCard label="Email verified" value={verified} note={`${accepted.length - verified} still to verify`} icon={MailCheck} />
        <StatCard label="Awaiting guardian" value={pendingCount} note="Invitation sent" icon={Clock} tone="muted" />
      </StatGrid>
      <ManagedList
        title="Guardian links"
        rows={links}
        rowKey={(link) => String(link.id)}
        searchText={(link) => `${link.player.name} ${link.player.email} ${link.guardian_email}`}
        searchPlaceholder="Search player or guardian"
        tabs={[
          { value: "all", label: "All", match: () => true },
          { value: "accepted", label: "Accepted", match: (link) => link.status === "accepted" },
          { value: "pending", label: "Pending", match: (link) => link.status === "pending" },
          { value: "expired", label: "Expired", match: (link) => link.status === "expired" },
        ]}
        filters={[{ key: "verified", label: "Any verification", options: ["Verified", "Not verified"], get: (link) => (link.guardian_verified ? "Verified" : "Not verified") }]}
        columns={[
          { key: "player", header: "Player", cell: (link) => <PersonCell name={link.player.name} subtitle={link.player.email} /> },
          { key: "guardian", header: "Guardian", cell: (link) => link.guardian_email },
          { key: "invited", header: "Invited", cell: (link) => fmt(link.invited_at) },
          { key: "accepted", header: "Accepted", cell: (link) => fmt(link.accepted_at) },
          { key: "status", header: "Status", cell: (link) => <StatusPill status={titleCase(link.status)} tones={GUARDIAN_TONES} /> },
          {
            key: "verified",
            header: "Email",
            cell: (link) =>
              link.status === "accepted" ? <Badge variant={link.guardian_verified ? "success" : "destructive"}>{link.guardian_verified ? "Verified" : "Not verified"}</Badge> : <span className="text-muted-foreground">—</span>,
          },
        ]}
        actions={() => [{ label: "Open player record" }, { label: "Raise safeguarding concern", destructive: true, separatorBefore: true }]}
        detail={(link) => ({
          title: link.player.name,
          description: `Guardian link #${link.id}`,
          fields: [
            { label: "Player email", value: link.player.email },
            { label: "Guardian email", value: link.guardian_email },
            { label: "Status", value: titleCase(link.status) },
            { label: "Invited", value: fmt(link.invited_at) },
            { label: "Accepted", value: fmt(link.accepted_at) },
            { label: "Invitation expires", value: fmt(link.expires_at) },
          ],
        })}
      />
    </div>
  );
}

const EMPLOYER_TONES = { Pending: "warning", Verified: "success", Rejected: "destructive", Suspended: "neutral" } as const;

export function EmployerQueue({ organizations, preview }: { organizations: AdminEmployer[]; preview: boolean }) {
  const { pending, run } = useRun();
  const [reasonFor, setReasonFor] = useState<{ id: number; action: "reject" | "suspend"; name: string } | null>(null);
  const count = (status: string) => organizations.filter((item) => item.status === status).length;

  function decide(id: number, action: "verify" | "reject" | "suspend", reason?: string) {
    if (preview) return previewToast("Employer decision");
    run(() => decideEmployerAction(id, action, reason));
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="People & verification"
        title="Employer verification"
        description="Check the company name and number, then verify or reject. Only a verified organization may post."
        actions={
          <>
            {preview ? <SampleBadge /> : null}
            <Button variant="outline" onClick={() => previewToast("Export")}>
              <FileDown /> Export CSV
            </Button>
          </>
        }
      />
      <StatGrid>
        <StatCard label="Employers" value={organizations.length} note="Registered organisations" icon={Building2} tone="muted" />
        <StatCard label="Waiting for review" value={count("pending")} note="Oldest first" icon={Clock} />
        <StatCard label="Verified" value={count("verified")} note="May post jobs" icon={ShieldCheck} tone="success" />
        <StatCard label="Rejected or suspended" value={count("rejected") + count("suspended")} note="Cannot post" icon={ShieldAlert} tone="muted" />
      </StatGrid>
      <ManagedList
        title="Organisations"
        rows={organizations}
        rowKey={(item) => String(item.id)}
        searchText={(item) => `${item.name} ${item.company_number} ${item.people.map((person) => `${person.name} ${person.email}`).join(" ")}`}
        searchPlaceholder="Search name, number or person"
        tabs={[
          { value: "all", label: "All", match: () => true },
          { value: "pending", label: "Pending", match: (item) => item.status === "pending" },
          { value: "verified", label: "Verified", match: (item) => item.status === "verified" },
          { value: "closed", label: "Rejected / suspended", match: (item) => item.status === "rejected" || item.status === "suspended" },
        ]}
        filters={[{ key: "country", label: "Any country", options: [...new Set(organizations.map((item) => item.country))], get: (item) => item.country }]}
        columns={[
          { key: "name", header: "Organisation", cell: (item) => <PersonCell name={item.name} subtitle={`${item.country} · ${item.company_number}`} /> },
          {
            key: "people",
            header: "People",
            cell: (item) => (
              <span className="text-muted-foreground">
                {item.people[0]?.name}
                {item.people.length > 1 ? ` +${item.people.length - 1}` : ""}
              </span>
            ),
          },
          { key: "registered", header: "Registered", cell: (item) => fmt(item.created_at) },
          { key: "status", header: "Status", cell: (item) => <StatusPill status={titleCase(item.status)} tones={EMPLOYER_TONES} /> },
        ]}
        actions={(item): RowAction<AdminEmployer>[] => [
          ...(item.status !== "verified" ? [{ label: "Verify", icon: CheckCircle2, onSelect: () => decide(item.id, "verify") }] : []),
          ...(item.status === "pending" ? [{ label: "Reject…", destructive: true, onSelect: () => setReasonFor({ id: item.id, action: "reject" as const, name: item.name }) }] : []),
          ...(item.status === "verified" ? [{ label: "Suspend…", destructive: true, onSelect: () => setReasonFor({ id: item.id, action: "suspend" as const, name: item.name }) }] : []),
        ]}
        detail={(item) => ({
          title: item.name,
          description: `${item.country} · company number ${item.company_number}`,
          fields: [
            { label: "Status", value: titleCase(item.status) },
            { label: "Registered", value: fmt(item.created_at) },
            ...item.people.map((person) => ({ label: person.is_owner ? "Owner" : "Member", value: `${person.name} (${person.email})` })),
            ...(item.reject_reason ? [{ label: "Reason", value: item.reject_reason }] : []),
          ],
          footer:
            item.status !== "verified" ? (
              <Button disabled={pending} onClick={() => decide(item.id, "verify")}>
                Verify organisation
              </Button>
            ) : undefined,
        })}
      />
      <ReasonDialog
        open={reasonFor !== null}
        title={reasonFor?.action === "reject" ? `Reject ${reasonFor.name}` : `Suspend ${reasonFor?.name ?? ""}`}
        description="The reason is saved with the decision and shown to the organisation."
        label="Reason"
        confirm={reasonFor?.action === "reject" ? "Reject" : "Suspend"}
        minLength={5}
        onClose={() => setReasonFor(null)}
        onSubmit={(reason) => {
          if (reasonFor) decide(reasonFor.id, reasonFor.action, reason);
          setReasonFor(null);
        }}
      />
    </div>
  );
}

const REQUEST_TONES = { "Copy of data": "soft", "Erase account": "destructive" } as const;

export function DataRequestQueue({ requests, preview }: { requests: AdminDataRequest[]; preview: boolean }) {
  const { pending, run } = useRun();
  const exports = requests.filter((request) => request.type === "export").length;
  const label = (request: AdminDataRequest) => (request.type === "export" ? "Copy of data" : "Erase account");
  const [now] = useState(() => Date.now());
  const daysLeft = (value: string) => Math.ceil((new Date(value).getTime() - now) / 86_400_000);

  function prepare(id: number) {
    if (preview) return previewToast("Prepare export");
    run(() => completeExportAction(id));
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Privacy · GDPR"
        title="Data requests"
        description="GDPR subject access and erasure. Copies of data are prepared here within 30 days. Erasure requests run by themselves after their 7-day grace."
        actions={preview ? <SampleBadge /> : undefined}
      />
      <StatGrid>
        <StatCard label="Open requests" value={requests.length} note="Waiting" icon={FileDown} />
        <StatCard label="Copies of data" value={exports} note="Prepared by hand" icon={FileDown} tone="muted" />
        <StatCard label="Erasures in grace" value={requests.length - exports} note="Run on their own" icon={Trash2} tone="muted" />
        <StatCard label="Due within 7 days" value={requests.filter((request) => daysLeft(request.due_at) <= 7).length} note="30-day limit" icon={Clock} tone="success" />
      </StatGrid>
      <ManagedList
        title="Pending requests"
        rows={requests}
        rowKey={(request) => String(request.id)}
        searchText={(request) => `${request.person.name} ${request.person.email}`}
        searchPlaceholder="Search person"
        tabs={[
          { value: "all", label: "All", match: () => true },
          { value: "export", label: "Copy of data", match: (request) => request.type === "export" },
          { value: "deletion", label: "Erasure", match: (request) => request.type === "deletion" },
        ]}
        columns={[
          { key: "person", header: "Person", cell: (request) => <PersonCell name={request.person.name} subtitle={request.person.email} /> },
          { key: "type", header: "Request", cell: (request) => <StatusPill status={label(request)} tones={REQUEST_TONES} /> },
          { key: "due", header: "Due", cell: (request) => `${fmt(request.due_at)} (${daysLeft(request.due_at)}d)` },
          { key: "grace", header: "Erased on", cell: (request) => fmt(request.grace_until) },
        ]}
        actions={(request) => (request.type === "export" ? [{ label: "Prepare export", icon: FileDown, onSelect: () => prepare(request.id) }] : [{ label: "View erasure schedule" }])}
        detail={(request) => ({
          title: label(request),
          description: `${request.person.name} · ${request.person.email}`,
          fields: [
            { label: "Due", value: fmt(request.due_at) },
            { label: "Erased on", value: fmt(request.grace_until) },
            { label: "Status", value: titleCase(request.status) },
          ],
          footer:
            request.type === "export" ? (
              <Button disabled={pending} onClick={() => prepare(request.id)}>
                Prepare export
              </Button>
            ) : undefined,
        })}
      />
    </div>
  );
}

const SAFEGUARDING_TONES = { Open: "destructive", "In review": "warning", Closed: "success" } as const;

export function SafeguardingQueue({ reports, title = "Safeguarding" }: { reports: AdminSafeguarding[]; title?: string }) {
  const { run } = useRun();
  const [closing, setClosing] = useState<number | null>(null);
  const count = (status: string) => reports.filter((report) => report.status === status).length;

  function update(id: number, status: string, resolution?: string) {
    run(() => updateSafeguardingAction(id, status, resolution));
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="People & verification"
        title={title}
        description="Review reports and record the outcome."
      />
      <StatGrid>
        <StatCard label="Reports" value={reports.length} note="All time" icon={ShieldAlert} tone="muted" />
        <StatCard label="Open" value={count("open")} note="Need a first look" icon={ShieldAlert} />
        <StatCard label="In review" value={count("in_review")} note="Being handled" icon={Clock} tone="muted" />
        <StatCard label="Closed" value={count("closed")} note="Resolution recorded" icon={CheckCircle2} tone="success" />
      </StatGrid>
      <ManagedList
        title="Reports"
        rows={reports}
        rowKey={(report) => String(report.id)}
        searchText={(report) => `${report.summary} ${report.reporter?.name ?? ""} ${report.subject?.name ?? ""}`}
        searchPlaceholder="Search summary or person"
        tabs={[
          { value: "all", label: "All", match: () => true },
          { value: "open", label: "Open", match: (report) => report.status === "open" },
          { value: "in_review", label: "In review", match: (report) => report.status === "in_review" },
          { value: "closed", label: "Closed", match: (report) => report.status === "closed" },
        ]}
        columns={[
          { key: "date", header: "Raised", cell: (report) => fmt(report.created_at) },
          { key: "summary", header: "Concern", className: "max-w-md", cell: (report) => <p className="line-clamp-2 whitespace-normal">{report.summary}</p> },
          { key: "reporter", header: "From", cell: (report) => (report.reporter ? <PersonCell name={report.reporter.name} /> : "Unknown") },
          { key: "subject", header: "About", cell: (report) => report.subject?.name ?? "—" },
          { key: "status", header: "Status", cell: (report) => <StatusPill status={titleCase(report.status)} tones={SAFEGUARDING_TONES} /> },
        ]}
        actions={(report): RowAction<AdminSafeguarding>[] =>
          report.status === "closed"
            ? []
            : [
                ...(report.status === "open" ? [{ label: "Start review", onSelect: () => update(report.id, "in_review") }] : []),
                { label: "Close with resolution…", onSelect: () => setClosing(report.id) },
              ]
        }
        detail={(report) => ({
          title: `Report #${report.id}`,
          description: report.summary,
          fields: [
            { label: "Category", value: safeguardingCategories[report.category ?? "general"] },
            { label: "Raised", value: fmt(report.created_at) },
            { label: "From", value: report.reporter ? `${report.reporter.name} (${report.reporter.email})` : "Unknown" },
            { label: "About", value: report.subject ? `${report.subject.name} (${report.subject.email})` : "—" },
            { label: "Status", value: titleCase(report.status) },
            ...(report.attachments?.length
              ? [{
                  label: "Attachments",
                  value: (
                    <ul className="flex flex-col gap-1">
                      {report.attachments.map((file) => (
                        <li key={file.id}><a className="text-primary underline-offset-2 hover:underline" href={`/api/admin/safeguarding/${report.id}/attachments/${file.id}`} target="_blank" rel="noreferrer">{file.name}</a></li>
                      ))}
                    </ul>
                  ),
                }]
              : []),
            ...(report.resolution ? [{ label: "Resolution", value: report.resolution }] : []),
          ],
        })}
      />
      <ReasonDialog
        open={closing !== null}
        title="Close report"
        description="Record what was done so the next person can see it."
        label="What was done?"
        confirm="Close report"
        minLength={3}
        onClose={() => setClosing(null)}
        onSubmit={(resolution) => {
          if (closing !== null) update(closing, "closed", resolution);
          setClosing(null);
        }}
      />
    </div>
  );
}

export function AssignmentManager({ assignments }: { assignments: PpmAssignmentRow[] }) {
  const { pending, run } = useRun();
  const [ppm, setPpm] = useState<number | null>(null);
  const [type, setType] = useState<"player" | "club">("player");
  const [subject, setSubject] = useState<number | null>(null);
  const managers = new Set(assignments.map((assignment) => assignment.ppm.id)).size;

  function end(id: number) {
    run(() => endAssignmentAction(id));
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Operations"
        title="Placement manager assignments"
        description="Choose which players and clubs each placement manager looks after."
      />
      <StatGrid>
        <StatCard label="Open assignments" value={assignments.length} note="Active now" icon={Users} />
        <StatCard label="Placement managers" value={managers} note="With caseload" icon={UserCheck} tone="muted" />
        <StatCard label="Players assigned" value={assignments.filter((assignment) => assignment.subject_type === "player").length} icon={Users} tone="muted" />
        <StatCard label="Clubs assigned" value={assignments.filter((assignment) => assignment.subject_type === "club").length} icon={Building2} tone="muted" />
      </StatGrid>

      <Panel title="New assignment" description="Pick a placement manager and who they look after.">
        <form
          className="flex flex-wrap items-end gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (ppm === null || subject === null) return;
            run(() => addAssignmentAction({ ppm_user_id: ppm, subject_type: type, subject_id: subject }));
          }}
        >
          <FieldGroup className="grid w-full max-w-3xl items-start gap-4 sm:grid-cols-3">
            <AssignmentPicker kind="ppm" label="Placement manager" onSelect={setPpm} />
            <Field>
              <FieldLabel>Assign a</FieldLabel>
              <Select value={type} onValueChange={(value) => {
                setType(value === "club" ? "club" : "player");
                setSubject(null);
              }}>
                <SelectTrigger aria-label="Assignment type"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="player">Player</SelectItem>
                  <SelectItem value="club">Club</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <AssignmentPicker key={type} kind={type} label={type === "club" ? "Club" : "Player"} onSelect={setSubject} />
          </FieldGroup>
          <Button type="submit" disabled={pending || ppm === null || subject === null}>
            Assign
          </Button>
        </form>
      </Panel>

      <ManagedList
        title="Open assignments"
        rows={assignments}
        rowKey={(assignment) => String(assignment.id)}
        searchText={(assignment) => `${assignment.ppm.name} ${assignment.ppm.email} ${assignment.subject_name ?? assignment.subject_id}`}
        searchPlaceholder="Search manager, player or club"
        tabs={[
          { value: "all", label: "All", match: () => true },
          { value: "player", label: "Players", match: (assignment) => assignment.subject_type === "player" },
          { value: "club", label: "Clubs", match: (assignment) => assignment.subject_type === "club" },
        ]}
        filters={[{ key: "ppm", label: "Any manager", options: [...new Set(assignments.map((assignment) => assignment.ppm.name))], get: (assignment) => assignment.ppm.name }]}
        columns={[
          { key: "ppm", header: "Placement manager", cell: (assignment) => <PersonCell name={assignment.ppm.name} subtitle={assignment.ppm.email} /> },
          { key: "type", header: "Looks after", cell: (assignment) => <Badge variant={assignment.subject_type === "club" ? "soft" : "neutral"}>{titleCase(assignment.subject_type)}</Badge> },
          { key: "subject", header: "Name", cell: (assignment) => assignment.subject_name ?? `#${assignment.subject_id}` },
          { key: "since", header: "Since", cell: (assignment) => fmt(assignment.created_at) },
        ]}
        actions={(assignment) => [{ label: "End assignment", destructive: true, onSelect: () => end(assignment.id) }]}
      />
    </div>
  );
}

function AssignmentPicker({ kind, label, onSelect }: {
  kind: AssignmentKind;
  label: string;
  onSelect: (id: number | null) => void;
}) {
  const [query, setQuery] = useState("");
  const [options, setOptions] = useState<AssignmentOption[] | null>(null);
  const [error, setError] = useState("");
  const [chosen, setChosen] = useState("");
  const [pending, startTransition] = useTransition();

  function search() {
    if (query.trim().length < 2 || pending) return;
    setError("");
    setOptions(null);
    startTransition(async () => {
      const result = await findAssignmentOptionsAction(kind, query);
      if (result.ok) setOptions(result.options);
      else setError(result.message);
    });
  }

  return (
    <Field>
      <FieldLabel htmlFor={`${kind}-lookup`}>{label}</FieldLabel>
      <div className="flex items-center gap-2">
        <Input
          id={`${kind}-lookup`}
          placeholder="Search by name"
          value={query}
          maxLength={80}
          disabled={pending}
          onChange={(event) => {
            setQuery(event.target.value);
            setChosen("");
            setOptions(null);
            setError("");
            onSelect(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              search();
            }
          }}
        />
        <Button type="button" variant="outline" disabled={pending || query.trim().length < 2} onClick={search}>
          {pending ? "Searching…" : "Search"}
        </Button>
      </div>
      {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
      {options?.length === 0 ? <p role="status" className="text-sm text-muted-foreground">No matching names.</p> : null}
      {options?.length ? (
        <Select value={chosen} onValueChange={(value) => { setChosen(value); onSelect(Number(value)); }}>
          <SelectTrigger className="w-full" aria-label={`Select ${label.toLowerCase()}`}><SelectValue placeholder={`Select ${label.toLowerCase()}`} /></SelectTrigger>
          <SelectContent>
            {options.map((option) => <SelectItem key={option.id} value={String(option.id)}>{option.name} · {option.detail}</SelectItem>)}
          </SelectContent>
        </Select>
      ) : null}
    </Field>
  );
}
