"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import {
  addAssignmentAction,
  completeExportAction,
  decideEmployerAction,
  endAssignmentAction,
  updateSafeguardingAction,
} from "@/app/(admin)/admin/queue-actions";
import { PageShell } from "@/components/portal/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type {
  AdminDataRequest,
  AdminEmployer,
  AdminGuardianLink,
  AdminSafeguarding,
  PpmAssignmentRow,
} from "@/lib/account/api";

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

const date = (value: string | null) => (value ? new Date(value).toLocaleString() : "—");

export function GuardianLinksTable({ links }: { links: AdminGuardianLink[] }) {
  return (
    <PageShell title="Guardian links" intro="Who says they are whose guardian, and whether the guardian email is verified. Nothing to approve here: this is for looking and for safeguarding checks.">
      <ul className="divide-y rounded-lg border text-sm">
        {links.length === 0 ? <li className="p-4 text-muted-foreground">No links yet.</li> : null}
        {links.map((link) => (
          <li key={link.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
            <div>
              <p className="font-medium">
                {link.player.name} <span className="font-normal text-muted-foreground">({link.player.email})</span>
              </p>
              <p className="text-muted-foreground">
                Guardian {link.guardian_email} · invited {date(link.invited_at)}
                {link.accepted_at ? ` · accepted ${date(link.accepted_at)}` : ""}
              </p>
            </div>
            <span className="flex gap-2">
              <Badge variant={link.status === "accepted" ? "default" : "secondary"}>{link.status}</Badge>
              {link.status === "accepted" ? <Badge variant={link.guardian_verified ? "default" : "destructive"}>{link.guardian_verified ? "email verified" : "email not verified"}</Badge> : null}
            </span>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function EmployerQueue({ organizations }: { organizations: AdminEmployer[] }) {
  const { pending, run } = useRun();

  function withReason(id: number, action: "reject" | "suspend") {
    const reason = window.prompt(action === "reject" ? "Why is it rejected?" : "Why is it suspended?");
    if (reason && reason.trim().length >= 5) run(() => decideEmployerAction(id, action, reason.trim()));
    else if (reason !== null) toast.error("Give a reason of at least 5 characters.");
  }

  return (
    <PageShell title="Employer verification" intro="Check the company name and number, then verify or reject. Only a verified organization may post.">
      <ul className="divide-y rounded-lg border text-sm">
        {organizations.length === 0 ? <li className="p-4 text-muted-foreground">Nothing waiting.</li> : null}
        {organizations.map((organization) => (
          <li key={organization.id} className="space-y-2 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-medium">
                {organization.name}{" "}
                <span className="font-normal text-muted-foreground">
                  · {organization.country} {organization.company_number}
                </span>
              </p>
              <Badge variant={organization.status === "verified" ? "default" : "secondary"}>{organization.status}</Badge>
            </div>
            <p className="text-muted-foreground">{organization.people.map((person) => `${person.name} (${person.email})`).join(", ")}</p>
            {organization.reject_reason ? <p className="text-muted-foreground">Reason: {organization.reject_reason}</p> : null}
            <div className="flex gap-2">
              {organization.status !== "verified" ? (
                <Button size="sm" disabled={pending} onClick={() => run(() => decideEmployerAction(organization.id, "verify"))}>
                  Verify
                </Button>
              ) : null}
              {organization.status === "pending" ? (
                <Button size="sm" variant="outline" disabled={pending} onClick={() => withReason(organization.id, "reject")}>
                  Reject
                </Button>
              ) : null}
              {organization.status === "verified" ? (
                <Button size="sm" variant="outline" disabled={pending} onClick={() => withReason(organization.id, "suspend")}>
                  Suspend
                </Button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function DataRequestQueue({ requests }: { requests: AdminDataRequest[] }) {
  const { pending, run } = useRun();

  return (
    <PageShell title="Data requests" intro="Copies of data are prepared here within 30 days. Erasure requests run by themselves after their 7 days.">
      <ul className="divide-y rounded-lg border text-sm">
        {requests.length === 0 ? <li className="p-4 text-muted-foreground">Nothing waiting.</li> : null}
        {requests.map((request) => (
          <li key={request.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
            <div>
              <p className="font-medium">
                {request.type === "export" ? "Copy of data" : "Erase account"} · {request.person.name}{" "}
                <span className="font-normal text-muted-foreground">({request.person.email})</span>
              </p>
              <p className="text-muted-foreground">
                Due {date(request.due_at)}
                {request.grace_until ? ` · erased on ${date(request.grace_until)}` : ""}
              </p>
            </div>
            {request.type === "export" ? (
              <Button size="sm" disabled={pending} onClick={() => run(() => completeExportAction(request.id))}>
                Prepare export
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function SafeguardingQueue({ reports }: { reports: AdminSafeguarding[] }) {
  const { pending, run } = useRun();

  function close(id: number) {
    const resolution = window.prompt("What was done?");
    if (resolution && resolution.trim() !== "") run(() => updateSafeguardingAction(id, "closed", resolution.trim()));
  }

  return (
    <PageShell title="Safeguarding" intro="Concerns raised by anyone signed in. Handle them promptly and record what was done.">
      <ul className="divide-y rounded-lg border text-sm">
        {reports.length === 0 ? <li className="p-4 text-muted-foreground">No reports.</li> : null}
        {reports.map((report) => (
          <li key={report.id} className="space-y-2 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-muted-foreground">
                {date(report.created_at)} · from {report.reporter?.name ?? "unknown"}
                {report.subject ? ` · about ${report.subject.name}` : ""}
              </p>
              <Badge variant={report.status === "closed" ? "secondary" : "destructive"}>{report.status}</Badge>
            </div>
            <p className="whitespace-pre-wrap">{report.summary}</p>
            {report.resolution ? <p className="text-muted-foreground">Resolution: {report.resolution}</p> : null}
            {report.status !== "closed" ? (
              <div className="flex gap-2">
                {report.status === "open" ? (
                  <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => updateSafeguardingAction(report.id, "in_review"))}>
                    Start review
                  </Button>
                ) : null}
                <Button size="sm" disabled={pending} onClick={() => close(report.id)}>
                  Close
                </Button>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

export function AssignmentManager({ assignments }: { assignments: PpmAssignmentRow[] }) {
  const { pending, run } = useRun();
  const [ppm, setPpm] = useState("");
  const [type, setType] = useState("player");
  const [subject, setSubject] = useState("");

  return (
    <PageShell title="Placement manager assignments" intro="A placement manager sees only the players and clubs assigned here. Use the numeric id of the person (from Users) or of the club.">
      <form
        className="flex flex-wrap items-end gap-2 rounded-lg border p-4"
        onSubmit={(event) => {
          event.preventDefault();
          run(() => addAssignmentAction({ ppm_user_id: Number(ppm), subject_type: type, subject_id: Number(subject) }));
        }}
      >
        <Input className="w-32" inputMode="numeric" required placeholder="PPM user id" value={ppm} onChange={(event) => setPpm(event.target.value)} />
        <select className="h-9 rounded-md border bg-background px-2 text-sm" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="player">Player (user id)</option>
          <option value="club">Club (id)</option>
        </select>
        <Input className="w-32" inputMode="numeric" required placeholder="Id" value={subject} onChange={(event) => setSubject(event.target.value)} />
        <Button type="submit" disabled={pending}>
          Assign
        </Button>
      </form>

      <ul className="divide-y rounded-lg border text-sm">
        {assignments.length === 0 ? <li className="p-4 text-muted-foreground">No open assignments.</li> : null}
        {assignments.map((assignment) => (
          <li key={assignment.id} className="flex items-center justify-between gap-2 p-4">
            <span>
              {assignment.ppm.name} → {assignment.subject_type} #{assignment.subject_id}
            </span>
            <Button size="sm" variant="ghost" disabled={pending} onClick={() => run(() => endAssignmentAction(assignment.id))}>
              End
            </Button>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
