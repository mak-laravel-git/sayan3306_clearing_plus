"use client"

import { ArrowLeft } from "lucide-react"
import { useState } from "react"

import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DateField } from "@/components/forms/date-field";
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { clubFeesPage } from "@/content/pages/clubs"
import type { PpmClaim } from "@/lib/preview/ppm"

const checks = [
  "Club is verified",
  "Coach is named",
  "Safeguarding officer is named",
  "The offer is realistic",
  "The player is eligible",
] as const

const day = 86_400_000
const formatDeadline = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short" })
const formatMoney = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })

type Decision = "Accepted" | "Hold" | "Declined"

export function ClaimReview({ claim }: { claim: PpmClaim }) {
  const [status, setStatus] = useState<string>(claim.status)
  const [completed, setCompleted] = useState<string[]>([])
  const [reason, setReason] = useState("")
  const [deadline, setDeadline] = useState<number | null>(null)
  const [decision, setDecision] = useState<Decision | null>(null)
  const [channelOpen, setChannelOpen] = useState(false)
  const [trialDate, setTrialDate] = useState("")
  const [trialNotes, setTrialNotes] = useState("")
  const [trialOutcome, setTrialOutcome] = useState("")
  const [contract, setContract] = useState("")
  const [message, setMessage] = useState("")
  const isReviewable = status === "Submitted" || status === "PPM Review"
  const isDiscussing = status === "Discussion"
  const canDecide = isDiscussing && (decision === null || decision === "Hold")
  const contractNumber = Number(contract)
  const hasContract = contract.trim() !== "" && Number.isFinite(contractNumber) && contractNumber > 0
  const feeMinor = hasContract ? Math.max(clubFeesPage.minimumFee * 100, Math.round(contractNumber * 100 * clubFeesPage.rate)) : 0

  function review(approved: boolean) {
    if (!isReviewable || (approved ? completed.length !== checks.length : !reason.trim())) return
    setStatus(approved ? "Discussion" : "Declined")
    setDeadline(approved ? Date.now() + 14 * day : null)
    setMessage(approved ? "Claim approved in this preview. The approval would add £100 to the monthly invoice." : "Claim rejected in this preview.")
  }

  function record(next: Decision) {
    if (!canDecide || (deadline !== null && Date.now() >= deadline) || (next === "Hold" && decision === "Hold")) return
    setDecision(next)
    if (next === "Hold") setDeadline(Date.now() + 7 * day)
    if (next === "Declined") setChannelOpen(false)
    setMessage(`Player decision recorded in this preview: ${next.toLowerCase()}.`)
  }

  return (
    <div className="space-y-6">
      <Link href="/ppm/claims" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
        <ArrowLeft className="size-4" aria-hidden /> Claim review queue
      </Link>
      <PageHeader title={`${claim.id} · ${claim.player}`} description={`${claim.club} · ${claim.stage}`} actions={<PreviewBadge />} />
      <p className="rounded-xl border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Sample Claim. Changes in this session are for review. Invoices, messages and reminders require live workflow integration.
      </p>
      <dl className="grid gap-4 rounded-xl border bg-card p-4 text-sm sm:grid-cols-3">
        <div><dt className="text-muted-foreground">Status</dt><dd className="mt-1"><Badge variant="secondary">{status}</Badge></dd></div>
        <div><dt className="text-muted-foreground">Placement manager</dt><dd className="mt-1 font-medium">{claim.assignee}</dd></div>
        <div><dt className="text-muted-foreground">Opened</dt><dd className="mt-1 font-medium">{claim.opened}</dd></div>
      </dl>
      {message ? <p role="status" className="rounded-lg border bg-card px-4 py-3 text-sm">{message}</p> : null}

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Credibility review" description="Confirm all five checks before approving the Claim.">
          <fieldset disabled={!isReviewable} className="space-y-4">
            <legend className="sr-only">Credibility checklist</legend>
            {checks.map((check) => (
              <label className="flex min-h-8 items-center gap-3 text-sm" key={check}>
                <input
                  type="checkbox"
                  className="size-4 accent-primary"
                  checked={completed.includes(check)}
                  onChange={(event) => {
                    const checked = event.target.checked
                    setCompleted((current) => checked ? [...current, check] : current.filter((item) => item !== check))
                  }}
                />
                {check}
              </label>
            ))}
            <label className="grid gap-2 text-sm font-medium">
              Rejection reason
              <Textarea value={reason} onChange={(event) => setReason(event.target.value)} maxLength={1000} rows={3} />
            </label>
            <div className="flex flex-wrap gap-2">
              <Button type="button" disabled={completed.length !== checks.length} onClick={() => review(true)}>Approve Claim</Button>
              <Button type="button" variant="destructive" disabled={!reason.trim()} onClick={() => review(false)}>Reject Claim</Button>
            </div>
          </fieldset>
        </Panel>

        <Panel title="Player decision" description="Record the player’s decision within 14 days. A Hold gives the player up to 7 days to decide.">
          <div className="space-y-4">
            <p className="text-sm">{decision ?? "Decision pending"}{deadline ? ` · Due ${formatDeadline.format(deadline)}` : ""}</p>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" disabled={!canDecide} onClick={() => record("Accepted")}>Accept</Button>
              <Button type="button" variant="outline" disabled={!canDecide || decision === "Hold"} onClick={() => record("Hold")}>Hold</Button>
              <Button type="button" variant="outline" disabled={!canDecide} onClick={() => record("Declined")}>Decline</Button>
            </div>
            <div className="flex items-center justify-between gap-4 border-t pt-4">
              <div>
                <label htmlFor="claim-channel" className="text-sm font-medium">Monitored club channel</label>
                <p className="mt-1 text-sm text-muted-foreground">A guardian must be included for players under 18.</p>
              </div>
              <Switch id="claim-channel" checked={channelOpen} disabled={!isDiscussing || decision === "Declined"} onCheckedChange={setChannelOpen} />
            </div>
          </div>
        </Panel>

        <Panel title="Trial & Club Negotiations" description="Record dates, notes and the trial outcome after the player accepts.">
          <fieldset disabled={decision !== "Accepted" || status === "Signed"} className="space-y-4">
            <legend className="sr-only">Trial details</legend>
            <label className="grid gap-2 text-sm font-medium">Trial date<DateField value={trialDate} onChange={setTrialDate} /></label>
            <label className="grid gap-2 text-sm font-medium">Notes<Textarea value={trialNotes} onChange={(event) => setTrialNotes(event.target.value)} maxLength={3000} rows={3} /></label>
            <label className="grid gap-2 text-sm font-medium">Outcome<Input value={trialOutcome} onChange={(event) => setTrialOutcome(event.target.value)} maxLength={160} /></label>
            <Button variant="outline" type="button" disabled={!trialDate || !trialOutcome.trim()} onClick={() => setMessage("Trial details recorded in this preview.")}>Record trial details</Button>
          </fieldset>
        </Panel>

        <Panel title="Signing" description="The fee is the greater of £3,000 or 10% of first-year contract value.">
          <div className="space-y-4 text-sm">
            <label className="grid gap-2 font-medium">
              First-year contract value (£)
              <Input type="number" min="0.01" step="0.01" value={contract} disabled={status === "Signed"} onChange={(event) => setContract(event.target.value)} />
            </label>
            <dl className="space-y-2">
              <div className="flex justify-between"><dt>Placement fee</dt><dd>{hasContract ? formatMoney.format(feeMinor / 100) : "—"}</dd></div>
              <div className="flex justify-between"><dt>Grassroots allocation</dt><dd>{hasContract ? formatMoney.format(Math.round(feeMinor * 0.05) / 100) : "—"}</dd></div>
            </dl>
            <Button type="button" disabled={!hasContract || decision !== "Accepted" || status === "Signed"} onClick={() => {
              setStatus("Signed")
              setChannelOpen(false)
              setMessage("Signing recorded in this preview.")
            }}>Mark as signed</Button>
          </div>
        </Panel>
      </div>
    </div>
  )
}
