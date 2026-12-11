"use client";

import { Disclosure } from "@/components/ui/disclosure";
import { ArrowLeft, BadgeCheck, ExternalLink } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { approveAction, rejectAction, requestChangesAction, verifyPerformanceAction } from "@/app/(admin)/admin/player-registrations/actions";
import { formatBytes, formatDate } from "@/components/portal-ui/format";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/lib/actions/result";
import type { AdminRegistrationDetail } from "@/lib/registration/api";

const titleCase = (value: string) => value.replace(/_/g, " ").replace(/^\w/, (char) => char.toUpperCase());
const TYPE_LABEL = { id: "Photo ID", release_evidence: "Release evidence", academy_history: "Academy history" } as const;

/** Everything a reviewer needs on one page, and the three decisions. */
export function RegistrationDetail({ registration }: { registration: AdminRegistrationDetail }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [decision, setDecision] = useState<"changes" | "reject" | null>(null);
  const [text, setText] = useState("");
  const reviewable = registration.status === "submitted";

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

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin · Player registration"
        title={registration.player.name}
        description={`${registration.player.email}${registration.player.date_of_birth ? ` · born ${formatDate(registration.player.date_of_birth)}${registration.player_profile?.age != null ? ` (age ${registration.player_profile.age})` : ""}` : ""}`}
        actions={
          <>
            {registration.consent_pending ? <Badge variant="warning">Consent pending</Badge> : null}
            {registration.renewal.recheck_required ? <Badge variant="warning">Key details changed: re-check</Badge> : null}
            <Badge variant={registration.status === "approved" ? "success" : registration.status === "rejected" ? "destructive" : "warning"}>{registration.status_label}</Badge>
          </>
        }
      />

      <Button asChild variant="ghost" className="w-fit">
        <Link href={"/admin/player-registrations" as Route}><ArrowLeft data-icon="inline-start" aria-hidden /> Back to the queue</Link>
      </Button>

      {reviewable || registration.status === "changes_requested" ? (
        <Panel title="Decision" description="Rejecting refunds the fee in full.">
          {registration.consent_pending ? (
            <p role="status" className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
              This player is under 18 and no guardian has given consent yet. You can ask for changes or reject, but you cannot approve until consent is given.
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            {reviewable ? (
              <>
                <Button disabled={pending || !registration.can_approve} onClick={() => act(() => approveAction(registration.id))}>Approve</Button>
                <Button variant="outline" disabled={pending} onClick={() => setDecision("changes")}>Request changes</Button>
              </>
            ) : null}
            <Button variant="destructive" disabled={pending} onClick={() => setDecision("reject")}>Reject and refund</Button>
          </div>
        </Panel>
      ) : null}

      <Panel title="Player profile" description="Check the photo and details against the documents.">
        <div className="flex flex-col gap-5 sm:flex-row">
          {registration.player_profile?.has_photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- private admin-only image
            <img src={`/api/admin/registrations/${registration.id}/photo`} alt={`Head and shoulders photo of ${registration.player.name}`} className="size-40 shrink-0 rounded-xl border object-cover" />
          ) : (
            <p className="flex size-40 shrink-0 items-center justify-center rounded-xl border border-dashed px-3 text-center text-sm text-muted-foreground">No photo uploaded</p>
          )}
          {registration.player_profile ? (
            <dl className="grid flex-1 gap-2 text-sm sm:grid-cols-2">
              <Row label="Age" value={registration.player_profile.age != null ? String(registration.player_profile.age) : "-"} />
              <Row label="Nationality" value={registration.player_profile.nationality ?? "-"} />
              <Row label="Main position" value={registration.player_profile.main_position ?? "-"} />
              <Row label="Other position" value={registration.player_profile.secondary_position ?? "-"} />
              <Row label="Preferred foot" value={registration.player_profile.preferred_foot ? titleCase(registration.player_profile.preferred_foot) : "-"} />
              <Row label="Height" value={registration.player_profile.height_cm ? `${registration.player_profile.height_cm} cm` : "-"} />
              <Row label="Availability" value={registration.player_profile.availability ?? "-"} />
              <Row label="Playing style" value={registration.player_profile.playing_style ?? "-"} />
              <Row label="Honours" value={registration.player_profile.honours ?? "-"} />
              <Row label="Representative football" value={registration.player_profile.representative_football ?? "-"} />
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">The player has not filled in a football profile yet.</p>
          )}
        </div>
        {registration.player_profile && registration.player_profile.career_history.length > 0 ? (
          <div className="mt-4">
            <p className="text-sm font-medium">Career history</p>
            <ul className="mt-2 grid gap-1.5 text-sm">
              {registration.player_profile.career_history.map((entry, index) => (
                <li key={index} className="rounded-lg border px-3 py-2">{Object.values(entry).filter((value) => value !== null && value !== "").join(" · ")}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Releasing club">
          <dl className="grid gap-2 text-sm">
            <Row label="Club" value={registration.releasing_club.name ?? "-"} />
            <Row label="Released on" value={registration.releasing_club.release_date ? formatDate(registration.releasing_club.release_date) : "-"} />
            <Row label="How they were told" value={registration.releasing_club.release_method_label ?? "-"} />
            <Row label="Who told them" value={registration.releasing_club.told_by ?? "-"} />
            <Row label="Fee" value={registration.fee ? `${registration.fee.amount} · ${registration.fee.reason_label}` : "-"} />
          </dl>
          {registration.releasing_club.no_proof ? (
            <p className="mt-3 rounded-lg bg-secondary/5 px-3 py-2 text-sm text-secondary">No release evidence was provided. Check the release with the club.</p>
          ) : null}
        </Panel>

        <Panel title="Grassroots club nominated">
          {registration.grassroots ? (
            <dl className="grid gap-2 text-sm">
              <Row label="Name" value={registration.grassroots.name} />
              <Row label="Place" value={[registration.grassroots.town_city, registration.grassroots.country].filter(Boolean).join(", ") || "-"} />
              <Row label="Postcode" value={registration.grassroots.postcode ?? "-"} />
              <Row label="Contact" value={[registration.grassroots.contact_name, registration.grassroots.contact_email].filter(Boolean).join(" · ") || "-"} />
              <Row label="Linked record" value={registration.grassroots.club_id ? `Club #${registration.grassroots.club_id}` : "Not linked yet"} />
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">No grassroots club nominated.</p>
          )}
          <Button asChild variant="outline" size="sm" className="mt-3 w-fit">
            <Link href={"/admin/grassroots" as Route}>Open grassroots clubs</Link>
          </Button>
        </Panel>
      </div>

      <Panel title="Documents" description="Opening a document is recorded in the access log.">
        {registration.documents.length === 0 ? <p className="text-sm text-muted-foreground">No documents uploaded.</p> : null}
        <ul className="grid gap-2">
          {registration.documents.map((document) => (
            <li key={document.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm">
              <span>
                <span className="font-medium">{TYPE_LABEL[document.type]}</span> · {document.name} · {formatBytes(document.size)}
                <span className="block text-xs text-muted-foreground">Uploaded {formatDate(document.uploaded_at)}{document.retention_until ? ` · deleted on ${formatDate(document.retention_until)}` : ""}</span>
              </span>
              <span className="flex items-center gap-2">
                <Badge variant={document.status === "clean" ? "success" : document.status === "rejected" ? "destructive" : "warning"}>{document.status === "clean" ? "Ready" : document.status === "rejected" ? "Rejected" : "Being checked"}</Badge>
                {document.status === "clean" ? (
                  <Button asChild size="sm" variant="outline">
                    <a href={`/api/documents/${document.id}/file?inline=1`} target="_blank" rel="noreferrer"><ExternalLink data-icon="inline-start" aria-hidden /> Open</a>
                  </Button>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
        {registration.document_access_log.length > 0 ? (
          <Disclosure className="mt-4 text-sm" triggerClassName="font-medium" summary={`Access log (${registration.document_access_log.length})`}>
            <ul className="mt-2 grid gap-1 pl-5 text-muted-foreground">
              {registration.document_access_log.map((entry, index) => (
                <li key={index}>{formatDate(entry.created_at)} · {entry.actor ?? "System"} · {titleCase(entry.action)} · {titleCase(entry.type)}</li>
              ))}
            </ul>
          </Disclosure>
        ) : null}
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Guardians" description="An invitation is not consent: only a verified guardian who has given consent counts.">
          {registration.guardians.length === 0 ? <p className="text-sm text-muted-foreground">{registration.is_minor ? "No guardian invited yet." : "Not needed: the player is 18 or over."}</p> : null}
          <ul className="grid gap-2 text-sm">
            {registration.guardians.map((guardian) => (
              <li key={guardian.id} className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2">
                <span>{guardian.name ?? guardian.email}<span className="block text-xs text-muted-foreground">{guardian.email} · invited {guardian.invited_at ? formatDate(guardian.invited_at) : "-"}</span></span>
                <Badge variant={guardian.status === "accepted" ? "success" : "warning"}>{titleCase(guardian.status)}</Badge>
              </li>
            ))}
          </ul>
          {registration.is_minor ? (
            <p className="mt-3 text-sm">Consent: <span className="font-semibold">{registration.consent_pending ? "Waiting for guardian consent" : "Given"}</span></p>
          ) : null}
        </Panel>

        <Panel title="Payments">
          {registration.payments.length === 0 ? <p className="text-sm text-muted-foreground">No payments.</p> : null}
          <ul className="grid gap-2 text-sm">
            {registration.payments.map((payment) => (
              <li key={payment.id} className="rounded-lg border px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">{payment.amount} · {titleCase(payment.kind)}</span>
                  <Badge variant={payment.status === "paid" ? "success" : payment.status === "failed" ? "destructive" : "neutral"}>{titleCase(payment.status)}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {formatDate(payment.paid_at ?? payment.created_at)}{payment.payer ? ` · paid by ${payment.payer}` : ""}
                  {payment.cancel_reason ? ` · ${payment.cancel_reason}` : ""}{payment.failure_reason ? ` · ${payment.failure_reason}` : ""}
                  {payment.refund_status ? ` · refund ${payment.refund_status}` : ""}
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Performance testing" description="Results stay Self-reported until you have checked them against the player's report.">
        {registration.performance.length === 0 ? <p className="text-sm text-muted-foreground">No results added.</p> : null}
        <ul className="grid gap-2 text-sm">
          {registration.performance.map((test) => (
            <li key={test.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2">
              <span>
                <span className="font-medium">{titleCase(test.category)}</span> · {test.tested_on} · {titleCase(test.source)}
                <span className="block text-xs text-muted-foreground">{Object.entries(test.metrics).map(([key, value]) => `${titleCase(key)}: ${value}`).join(" · ")}</span>
                <span className="block text-xs text-muted-foreground">{test.has_report ? `Report: ${test.report_name}` : "No report: it cannot be verified."}</span>
              </span>
              <span className="flex items-center gap-2">
                <Badge variant={test.verification === "verified" ? "success" : "neutral"}>{test.verification === "verified" ? <BadgeCheck className="mr-1 size-3.5" aria-hidden /> : null}{test.verification_label}</Badge>
                {test.has_report && test.report_document_id ? (
                  <Button asChild size="sm" variant="outline"><a href={`/api/documents/${test.report_document_id}/file?inline=1`} target="_blank" rel="noreferrer">Report</a></Button>
                ) : null}
                <Button size="sm" variant="outline" disabled={pending || (test.verification !== "verified" && !test.has_report)} onClick={() => act(() => verifyPerformanceAction(test.id, test.verification !== "verified"))}>
                  {test.verification === "verified" ? "Mark self-reported" : "Verify"}
                </Button>
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      <Dialog open={decision !== null} onOpenChange={(open) => { if (!open) { setDecision(null); setText(""); } }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{decision === "reject" ? "Reject and refund" : "Request changes"}</DialogTitle>
            <DialogDescription>{decision === "reject" ? "The player is told why and the whole fee is refunded." : "The player sees this note and can fix the points without paying again."}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-1.5">
            <Label htmlFor="decision-text">{decision === "reject" ? "Reason" : "What needs to change"}</Label>
            <Textarea id="decision-text" rows={4} maxLength={decision === "reject" ? 500 : 1000} value={text} onChange={(event) => setText(event.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDecision(null)}>Cancel</Button>
            <Button
              variant={decision === "reject" ? "destructive" : "default"}
              disabled={pending || text.trim().length < 5}
              onClick={() => act(() => (decision === "reject" ? rejectAction(registration.id, text) : requestChangesAction(registration.id, text)), () => { setDecision(null); setText(""); })}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[minmax(7rem,9rem)_1fr] items-baseline gap-x-4 border-b border-slate-100 pb-2 last:border-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 font-medium break-words">{value}</dd>
    </div>
  );
}
