"use client";

import { Check, CircleDashed, ExternalLink, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { decideGuardianAction } from "@/app/(admin)/admin/guardians/actions";
import { formatDate } from "@/components/portal-ui/format";
import { Panel } from "@/components/portal-ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import type { AdminGuardianDetail, AdminGuardianSummary } from "@/lib/account/api";

const VARIANT = { unverified: "secondary", pending_review: "warning", verified: "success", changes_requested: "warning", rejected: "destructive", revoked: "destructive" } as const;

const TABS = [
  { value: "pending_review", label: "To review" },
  { value: "changes_requested", label: "Changes asked" },
  { value: "verified", label: "Verified" },
  { value: "rejected", label: "Not verified" },
  { value: "unverified", label: "Setting up" },
];

const PAPER_LABEL: Record<string, string> = { guardian_id: "Photo ID", relationship_proof: "Proof of relationship", address_proof: "Proof of address" };
const STEP_LABEL: Record<string, string> = { email: "Email verified", details: "Details complete", id: "Photo ID", relationship_proof: "Proof of relationship", address_proof: "Proof of address (optional)" };

type Decision = { kind: "request-changes" | "reject" | "revoke" };

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "?";
}

function Fact({ label, value, hint, className = "" }: { label: string; value: string; hint?: string; className?: string }) {
  return (
    <div className={`rounded-2xl bg-background p-3 ring-1 ring-border ${className}`}>
      <p className="text-[11px] text-muted-foreground">{label}{hint ? <span className="ml-1 opacity-70">({hint})</span> : null}</p>
      <p className="mt-0.5 font-medium break-words">{value}</p>
    </div>
  );
}

export function GuardiansReview({ rows, detail, status }: { rows: AdminGuardianSummary[]; detail: AdminGuardianDetail | null; status: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [decision, setDecision] = useState<Decision | null>(null);
  const [text, setText] = useState("");
  const stepEntries = detail ? Object.entries(detail.steps) : [];
  const doneCount = stepEntries.filter(([, step]) => step.done).length;

  function decide(action: "approve" | "request-changes" | "reject" | "revoke", reason?: string) {
    if (!detail) return;
    start(async () => {
      const result = await decideGuardianAction(detail.id, action, reason);
      if (result.ok) {
        toast.success(result.message);
        setDecision(null);
        setText("");
        router.push(`/admin/guardians?status=${status}`);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  const reasonText = {
    "request-changes": { title: "Request changes", help: "The guardian sees this note and can fix the points and send it again.", label: "What needs to change" },
    reject: { title: "Do not verify", help: "The guardian is told why. Their consent will not count.", label: "Reason" },
    revoke: { title: "Remove verification", help: "Consent stops counting at once and every player they stood for is hidden from clubs.", label: "Reason" },
  };

  return (
    <>
      <Panel flush>
        <div className="flex flex-wrap gap-2 px-6 pb-4">
          {TABS.map((tab) => (
            <Button key={tab.value} size="sm" variant={status === tab.value ? "default" : "outline"} onClick={() => router.push(`/admin/guardians?status=${tab.value}`)}>
              {tab.label}
            </Button>
          ))}
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Guardian</TableHead>
              <TableHead>Relationship</TableHead>
              <TableHead>Players</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                  Nobody here.
                </TableCell>
              </TableRow>
            ) : null}
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>
                  <p className="font-medium">{row.name}</p>
                  <p className="text-xs text-muted-foreground">{row.email}</p>
                </TableCell>
                <TableCell>{row.relationship ?? "-"}</TableCell>
                <TableCell>{row.players.join(", ") || "-"}</TableCell>
                <TableCell>
                  <Badge variant={VARIANT[row.status]}>{row.status_label}</Badge>
                  <p className="mt-1 text-xs text-muted-foreground">{row.submitted_at ? `Sent ${formatDate(row.submitted_at)}` : ""}</p>
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="outline" onClick={() => router.push(`/admin/guardians?status=${status}&id=${row.id}`)}>
                    Open
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>

      <Sheet open={detail !== null} onOpenChange={(open) => !open && router.push(`/admin/guardians?status=${status}`)}>
        <SheetContent className="gap-0 overflow-hidden rounded-3xl p-0 shadow-2xl data-[side=right]:inset-y-3 data-[side=right]:right-3 data-[side=right]:h-[calc(100%-1.5rem)] data-[side=right]:w-[calc(100%-1.5rem)] data-[side=right]:rounded-3xl data-[side=right]:border data-[side=right]:sm:max-w-3xl [&>button]:text-white [&>button]:hover:bg-white/15">
          {detail ? (
            <>
              <SheetHeader className="relative gap-4 overflow-hidden bg-[linear-gradient(135deg,#0e2a52_0%,#3222c2_100%)] p-8 pr-14 text-white">
                <div className="flex items-center gap-4">
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-white/15 text-xl font-bold ring-1 ring-white/25" aria-hidden>
                    {initials(detail.name)}
                  </span>
                  <div className="min-w-0">
                    <SheetTitle className="truncate text-2xl text-white">{detail.name}</SheetTitle>
                    <SheetDescription className="truncate text-white/70">{detail.email}</SheetDescription>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={VARIANT[detail.status]} className="ring-2 ring-white">{detail.status_label}</Badge>
                  {detail.trust_level === "strong" ? <Badge variant="success">Strong trust</Badge> : null}
                  <span className="ml-auto text-xs text-white/70">
                    {doneCount} of {stepEntries.length} checks done
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/20" role="progressbar" aria-valuemin={0} aria-valuemax={stepEntries.length} aria-valuenow={doneCount} aria-label="Checks done">
                  <div className="h-full rounded-full bg-emerald-300 transition-all" style={{ width: `${(doneCount / Math.max(stepEntries.length, 1)) * 100}%` }} />
                </div>
              </SheetHeader>

              <div className="flex-1 overflow-y-auto bg-muted/30 px-8 py-6 text-sm">
                <div className="flex flex-col gap-7">
                  <section aria-labelledby="g-details">
                    <h3 id="g-details" className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">Check against the ID</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <Fact label="Name" value={detail.name} />
                      <Fact label="Born" value={formatDate(detail.details.date_of_birth)} />
                      <Fact label="Phone" value={detail.details.phone ?? "-"} hint="not code-checked" />
                      <Fact label="Relationship" value={detail.details.relationship_other ?? detail.details.relationship ?? "-"} />
                      <Fact className="col-span-2" label="Address" value={detail.details.address ?? "-"} />
                    </div>
                  </section>

                  <section aria-labelledby="g-checks">
                    <h3 id="g-checks" className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">Checklist</h3>
                    <ul className="flex flex-wrap gap-2">
                      {stepEntries.map(([key, step]) => (
                        <li key={key} className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ${step.done ? "bg-emerald-50 text-emerald-800 ring-emerald-200" : "bg-background text-muted-foreground ring-border"}`}>
                          {step.done ? <Check className="size-3.5" aria-hidden /> : <CircleDashed className="size-3.5" aria-hidden />}
                          {STEP_LABEL[key]}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section aria-labelledby="g-papers">
                    <h3 id="g-papers" className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">Documents</h3>
                    {detail.documents.length === 0 ? <p className="rounded-2xl border border-dashed bg-background p-4 text-center text-muted-foreground">Nothing uploaded yet.</p> : null}
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {detail.documents.map((document) => (
                        <li key={document.id}>
                          <a href={`/api/documents/${document.id}/file?inline=1`} target="_blank" rel="noreferrer" className="group flex h-full items-center gap-3 rounded-2xl bg-background p-3 ring-1 ring-border transition hover:ring-primary">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><FileText className="size-5" aria-hidden /></span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-medium">{PAPER_LABEL[document.type] ?? document.type}</span>
                              <span className="block truncate text-xs text-muted-foreground">{document.name}</span>
                            </span>
                            <span className="sr-only">Open</span>
                            <ExternalLink className="size-4 shrink-0 text-muted-foreground transition group-hover:text-primary" aria-hidden />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section aria-labelledby="g-players">
                    <h3 id="g-players" className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">Players they stand for</h3>
                    <ul className="flex flex-col gap-2">
                      {detail.links.map((link) => (
                        <li key={link.player.id} className="rounded-2xl bg-background p-3 ring-1 ring-border">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold">{link.player.name}</p>
                            <span className="text-xs text-muted-foreground">born {formatDate(link.player.date_of_birth)}</span>
                          </div>
                          <p className="mt-1.5 rounded-lg bg-muted/60 px-2.5 py-1.5 text-xs text-muted-foreground">
                            The player named <span className="font-medium text-foreground">{link.named_by_player ?? "-"}</span> as their <span className="font-medium text-foreground">{link.relationship_by_player ?? "-"}</span>
                          </p>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {detail.decision_reason ? (
                    <p className="rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-3 text-amber-900">
                      <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase">Last note</span>
                      {detail.decision_reason}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t bg-background px-8 py-4">
                {detail.status === "pending_review" || detail.status === "changes_requested" ? (
                  <Button variant="ghost" className="mr-auto text-destructive hover:text-destructive" disabled={pending} onClick={() => setDecision({ kind: "reject" })}>Do not verify</Button>
                ) : null}
                {detail.status === "verified" ? (
                  <Button variant="destructive" disabled={pending} onClick={() => setDecision({ kind: "revoke" })}>Remove verification</Button>
                ) : null}
                {detail.status === "pending_review" ? (
                  <>
                    <Button variant="outline" disabled={pending} onClick={() => setDecision({ kind: "request-changes" })}>Request changes</Button>
                    <Button disabled={pending} onClick={() => decide("approve")}>Verify</Button>
                  </>
                ) : null}
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>

      <Dialog open={decision !== null} onOpenChange={(open) => { if (!open) { setDecision(null); setText(""); } }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{decision ? reasonText[decision.kind].title : ""}</DialogTitle>
            <DialogDescription>{decision ? reasonText[decision.kind].help : ""}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor="guardian-decision">{decision ? reasonText[decision.kind].label : ""}</Label>
            <Textarea id="guardian-decision" rows={4} maxLength={500} value={text} onChange={(event) => setText(event.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDecision(null)}>Cancel</Button>
            <Button variant={decision?.kind === "request-changes" ? "default" : "destructive"} disabled={pending || text.trim().length < 5} onClick={() => decision && decide(decision.kind, text)}>
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
