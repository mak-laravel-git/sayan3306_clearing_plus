"use client";

import { Check, CircleDashed } from "lucide-react";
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

export function GuardiansReview({ rows, detail, status }: { rows: AdminGuardianSummary[]; detail: AdminGuardianDetail | null; status: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [decision, setDecision] = useState<Decision | null>(null);
  const [text, setText] = useState("");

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
        <SheetContent className="overflow-y-auto sm:max-w-lg">
          {detail ? (
            <>
              <SheetHeader>
                <SheetTitle>{detail.name}</SheetTitle>
                <SheetDescription>
                  {detail.email} · <Badge variant={VARIANT[detail.status]}>{detail.status_label}</Badge>
                  {detail.trust_level === "strong" ? <Badge className="ml-1" variant="success">Strong trust</Badge> : null}
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-5 px-4 pb-6 text-sm">
                <section>
                  <h3 className="mb-2 font-semibold">Details to check against the ID</h3>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                    <dt className="text-muted-foreground">Name</dt><dd>{detail.name}</dd>
                    <dt className="text-muted-foreground">Born</dt><dd>{formatDate(detail.details.date_of_birth)}</dd>
                    <dt className="text-muted-foreground">Phone</dt><dd>{detail.details.phone ?? "-"} <span className="text-xs text-muted-foreground">(not code-checked)</span></dd>
                    <dt className="text-muted-foreground">Relationship</dt><dd>{detail.details.relationship_other ?? detail.details.relationship ?? "-"}</dd>
                    <dt className="text-muted-foreground">Address</dt><dd>{detail.details.address ?? "-"}</dd>
                  </dl>
                </section>

                <section>
                  <h3 className="mb-2 font-semibold">Checklist</h3>
                  <ul className="flex flex-col gap-1.5">
                    {Object.entries(detail.steps).map(([key, step]) => (
                      <li key={key} className="flex items-center gap-2">
                        {step.done ? <Check className="size-4 text-emerald-600" aria-hidden /> : <CircleDashed className="size-4 text-muted-foreground" aria-hidden />}
                        <span className={step.done ? "" : "text-muted-foreground"}>{STEP_LABEL[key]}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="mb-2 font-semibold">Papers</h3>
                  {detail.documents.length === 0 ? <p className="text-muted-foreground">None uploaded.</p> : null}
                  <ul className="flex flex-col gap-2">
                    {detail.documents.map((document) => (
                      <li key={document.id} className="flex items-center justify-between gap-3 rounded-lg border p-2">
                        <div className="min-w-0">
                          <p className="font-medium">{PAPER_LABEL[document.type] ?? document.type}</p>
                          <p className="truncate text-xs text-muted-foreground">{document.name}</p>
                        </div>
                        <Button asChild size="sm" variant="outline">
                          <a href={`/api/documents/${document.id}/file?inline=1`} target="_blank" rel="noreferrer">
                            Open
                          </a>
                        </Button>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3 className="mb-2 font-semibold">Players they stand for</h3>
                  <ul className="flex flex-col gap-2">
                    {detail.links.map((link) => (
                      <li key={link.player.id} className="rounded-lg border p-2">
                        <p className="font-medium">{link.player.name} <span className="text-xs text-muted-foreground">born {formatDate(link.player.date_of_birth)}</span></p>
                        <p className="text-xs text-muted-foreground">The player named: {link.named_by_player ?? "-"} ({link.relationship_by_player ?? "-"})</p>
                      </li>
                    ))}
                  </ul>
                </section>

                {detail.decision_reason ? <p className="rounded-lg bg-muted/60 p-3">Last note: {detail.decision_reason}</p> : null}

                <div className="flex flex-wrap gap-2">
                  {detail.status === "pending_review" ? (
                    <>
                      <Button disabled={pending} onClick={() => decide("approve")}>Verify</Button>
                      <Button variant="outline" disabled={pending} onClick={() => setDecision({ kind: "request-changes" })}>Request changes</Button>
                    </>
                  ) : null}
                  {detail.status === "pending_review" || detail.status === "changes_requested" ? (
                    <Button variant="destructive" disabled={pending} onClick={() => setDecision({ kind: "reject" })}>Do not verify</Button>
                  ) : null}
                  {detail.status === "verified" ? (
                    <Button variant="destructive" disabled={pending} onClick={() => setDecision({ kind: "revoke" })}>Remove verification</Button>
                  ) : null}
                </div>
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
