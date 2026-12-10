"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { approveAction, rejectAction, requestChangesAction, retryRefundAction } from "@/app/(admin)/admin/player-registrations/actions";
import { CountryFilterBar } from "@/components/admin/country-filter-bar";
import { Panel } from "@/components/portal-ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/lib/actions/result";
import { downloadCsv } from "@/lib/csv";
import type { AdminRegistrationRow } from "@/lib/registration/api";

const VARIANT = { submitted: "warning", changes_requested: "warning", approved: "success", rejected: "destructive", draft: "secondary", awaiting_payment: "secondary", expired: "secondary" } as const;

type Decision = { row: AdminRegistrationRow; kind: "changes" | "reject" };

export function RegistrationsReview({ rows: allRows }: { rows: AdminRegistrationRow[] }) {
  const [country, setCountry] = useState("all");
  const rows = country === "all" ? allRows : allRows.filter((row) => row.country === country);
  const countries = [...new Set(allRows.map((row) => row.country).filter((c): c is string => !!c))].sort();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [decision, setDecision] = useState<Decision | null>(null);
  const [text, setText] = useState("");

  function act(work: () => Promise<ActionResult>, done?: () => void) {
    start(async () => {
      const result = await work();
      if (result.ok) {
        toast.success(result.message);
        done?.();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  function confirm() {
    if (!decision) return;
    const { row, kind } = decision;
    act(() => (kind === "changes" ? requestChangesAction(row.id, text) : rejectAction(row.id, text)), () => {
      setDecision(null);
      setText("");
    });
  }

  return (
    <Panel title="Review queue" description="Oldest submissions first. Rejecting refunds the fee in full." flush>
      <CountryFilterBar countries={countries} value={country} onChange={setCountry} onExport={() => downloadCsv("registrations.csv", ["Player", "Email", "Country", "Releasing club", "Fee", "Status"], rows.map((row) => [row.player.name, row.player.email, row.country, row.releasing_club, row.fee, row.status_label]))} />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Player</TableHead>
            <TableHead>Releasing club</TableHead>
            <TableHead>Fee</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow><TableCell colSpan={5} className="py-8 text-center text-muted-foreground">No registrations to review yet.</TableCell></TableRow>
          ) : null}
          {rows.map((row) => (
            <TableRow key={row.id} className="cursor-pointer" onClick={() => router.push(`/admin/player-registrations/${row.id}`)}>
              <TableCell>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- a private image served through the BFF; hidden when the player has none */}
                  <img src={`/api/admin/registrations/${row.id}/photo`} alt="" className="size-10 rounded-full bg-muted object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} />
                  <div><p className="font-medium">{row.player.name}</p><p className="text-xs text-muted-foreground">{row.player.email}</p></div>
                </div>
              </TableCell>
              <TableCell>{row.releasing_club ?? "-"}</TableCell>
              <TableCell>
                {row.fee ?? "-"} <span className="text-xs text-muted-foreground">{row.payment_status ?? ""}</span>
                {row.paid_by_guardian ? <p className="text-xs text-muted-foreground">Paid by a guardian</p> : null}
                {row.refund_status === "pending" ? <p className="text-xs text-amber-700">Refund on its way</p> : null}
                {row.refund_status === "failed" ? <p className="text-xs text-red-700">Refund failed</p> : null}
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  <Badge variant={VARIANT[row.status]}>{row.status_label}</Badge>
                  {row.consent_pending ? <Badge variant="warning">Consent pending</Badge> : null}
                  {row.recheck_required ? <Badge variant="warning">Re-check</Badge> : null}
                </div>
                {row.decision_reason ? <p className="mt-1 max-w-56 text-xs text-muted-foreground">{row.decision_reason}</p> : null}
              </TableCell>
              <TableCell className="text-right" onClick={(event) => event.stopPropagation()}>
                {row.refund_status === "failed" ? (
                  <Button size="sm" variant="outline" disabled={pending} onClick={() => act(() => retryRefundAction(row.id))}>Retry refund</Button>
                ) : null}
                {row.status === "submitted" || row.status === "changes_requested" ? (
                  <div className="flex flex-wrap justify-end gap-2">
                    {row.status === "submitted" ? (
                      <>
                        <Button size="sm" disabled={pending || row.consent_pending} title={row.consent_pending ? "Waiting for guardian consent" : undefined} onClick={() => act(() => approveAction(row.id))}>Approve</Button>
                        <Button size="sm" variant="outline" disabled={pending} onClick={() => setDecision({ row, kind: "changes" })}>Request changes</Button>
                      </>
                    ) : null}
                    <Button size="sm" variant="destructive" disabled={pending} onClick={() => setDecision({ row, kind: "reject" })}>Reject and refund</Button>
                  </div>
                ) : row.refund_status === "failed" ? null : (
                  <Button size="sm" variant="outline" onClick={() => router.push(`/admin/player-registrations/${row.id}`)}>Open</Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={decision !== null} onOpenChange={(open) => { if (!open) { setDecision(null); setText(""); } }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{decision?.kind === "reject" ? "Reject and refund" : "Request changes"}</DialogTitle>
            <DialogDescription>
              {decision?.kind === "reject"
                ? `${decision.row.player.name} is told why and the whole fee is refunded.`
                : `${decision?.row.player.name} sees this note and can fix the points without paying again.`}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor="decision-text">{decision?.kind === "reject" ? "Reason" : "What needs to change"}</Label>
            <Textarea id="decision-text" rows={4} maxLength={decision?.kind === "reject" ? 500 : 1000} value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDecision(null)}>Cancel</Button>
            <Button variant={decision?.kind === "reject" ? "destructive" : "default"} disabled={pending || text.trim().length < 5} onClick={confirm}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Panel>
  );
}
