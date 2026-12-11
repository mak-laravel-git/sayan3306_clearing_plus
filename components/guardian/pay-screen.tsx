"use client"

import { AlertTriangle, CalendarCheck, CheckCircle2, Clock, CreditCard, RotateCcw, ShieldCheck, Wallet, type LucideIcon } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState, useTransition, type ReactNode } from "react"
import { toast } from "sonner"

import { payForPlayerAction, renewForPlayerAction } from "@/app/(guardian)/guardian/actions"
import { formatDate } from "@/components/portal-ui/format"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { GuardianRegistration } from "@/lib/account/api"

/** The registration fee for each young player: pay it, follow the refund, renew it. */
export function PayScreen({ registrations }: { registrations: GuardianRegistration[] }) {
  const router = useRouter()
  const returned = useSearchParams().get("checkout")
  const waiting = returned === "success" && registrations.some(({ registration }) => registration.status === "awaiting_payment" || registration.payment?.status === "pending")
  const [tries, setTries] = useState(0)

  // The confirmation comes from Stripe's signed webhook and can arrive after the page does.
  useEffect(() => {
    if (!waiting || tries >= 20) return
    const timer = setTimeout(() => {
      setTries((count) => count + 1)
      router.refresh()
    }, 3000)
    return () => clearTimeout(timer)
  }, [waiting, tries, router])

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Guardian"
        title="Registration fee"
        description="You can pay the Annual Player Registration Admin Fee for a player under 18. It is refunded in full to your card if the registration is not approved. Renewal is always your choice and never automatic."
      />

      {waiting ? (
        <div role="status" className="flex items-start gap-4 rounded-2xl border border-secondary/15 bg-secondary/5 p-5 text-secondary">
          <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
          <div className="text-sm">
            <p className="font-semibold">Confirming your payment…</p>
            <p>{tries >= 20 ? "This is taking longer than usual. You do not need to pay again: we will email you when Stripe confirms it." : "Stripe is confirming it with your bank. This page updates by itself."}</p>
          </div>
        </div>
      ) : null}
      {returned === "cancelled" ? <p role="status" className="rounded-2xl border bg-muted/40 p-4 text-sm">Payment cancelled. Nothing was charged.</p> : null}

      {registrations.length === 0 ? (
        <Panel title="No players linked">
          <p className="text-sm text-muted-foreground">Open the link in a player&apos;s invitation email to be linked.</p>
        </Panel>
      ) : null}

      {registrations.map((entry) => (
        <PlayerFee key={entry.player.id} entry={entry} />
      ))}
    </div>
  )
}

const STAGES = ["Details done", "Fee paid", "Under review", "Approved"] as const

/** How far along the registration is, for the progress tracker (null hides it). */
function stageOf(status: string): number | null {
  switch (status) {
    case "draft":
      return 0
    case "awaiting_payment":
      return 1
    case "submitted":
    case "changes_requested":
      return 2
    case "approved":
    case "expired":
      return 3
    default:
      return null
  }
}

function Tile({ icon: Icon, label, children, tone = "default" }: { icon: LucideIcon; label: string; children: ReactNode; tone?: "default" | "success" | "warning" }) {
  const toneClass = tone === "success" ? "bg-emerald-50 text-emerald-700" : tone === "warning" ? "bg-amber-50 text-amber-700" : "bg-primary/10 text-primary"
  return (
    <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
      <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${toneClass}`}>
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <div className="mt-0.5 text-sm font-semibold text-foreground">{children}</div>
      </div>
    </div>
  )
}

function PlayerFee({ entry }: { entry: GuardianRegistration }) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const { player, registration } = entry
  const payment = registration.payment
  const canPay = registration.status === "awaiting_payment" && registration.fee !== null
  const missing = Object.entries(registration.steps).filter(([key, step]) => key !== "payment" && step.applies && !step.done)
  const stage = stageOf(registration.status)

  function go(action: (id: number) => Promise<{ ok: boolean; message: string }>) {
    start(async () => {
      const result = await action(player.id)
      if (result.ok) {
        toast.success(result.message)
        router.refresh()
      } else {
        toast.error(result.message)
      }
    })
  }

  return (
    <Panel
      title={player.name}
      action={<Badge variant={registration.live ? "success" : "soft"}>{registration.status_label}</Badge>}
    >
      <div className="flex flex-col gap-5">
        {stage !== null ? (
          <ol className="grid grid-cols-4 gap-2" aria-label="Registration progress">
            {STAGES.map((label, index) => {
              const done = index < stage || (index === stage && stage === 3)
              const current = index === stage && !done
              return (
                <li key={label} className="flex flex-col gap-2">
                  <span className={`h-1.5 rounded-full ${done ? "bg-emerald-500" : current ? "bg-primary" : "bg-muted"}`} />
                  <span className={`flex items-center gap-1.5 text-xs ${done || current ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                    {done ? <CheckCircle2 className="size-3.5 text-emerald-600" aria-hidden /> : null}
                    {label}
                  </span>
                </li>
              )
            })}
          </ol>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <Tile icon={Wallet} label="Registration fee">
            {registration.fee ? registration.fee.amount : "Not worked out yet"}
            {registration.fee ? <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{registration.fee.reason_label}</span> : null}
          </Tile>
          {payment?.paid_at ? (
            <Tile icon={CheckCircle2} label="Paid" tone="success">
              {formatDate(payment.paid_at)}
              {payment.paid_by ? <span className="mt-0.5 block text-xs font-normal text-muted-foreground">by {payment.paid_by}</span> : null}
            </Tile>
          ) : null}
          {payment?.refunded_at ? (
            <Tile icon={RotateCcw} label="Refunded" tone="warning">
              {formatDate(payment.refunded_at)}
              {payment.refund_status === "pending" ? <span className="mt-0.5 block text-xs font-normal text-muted-foreground">On its way to your card</span> : null}
            </Tile>
          ) : null}
          {registration.expires_at ? (
            <Tile icon={CalendarCheck} label="Valid until" tone="success">
              {formatDate(registration.expires_at)}
            </Tile>
          ) : null}
        </div>

        {payment?.status === "failed" ? (
          <p role="status" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            The last payment did not go through. Nothing was charged.
          </p>
        ) : null}
        {payment?.refund_status === "failed" ? (
          <p role="status" className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            We are sorting out the refund and will email you.
          </p>
        ) : null}
        {registration.status === "draft" ? (
          <p className="rounded-xl border border-dashed bg-muted/30 p-3 text-sm text-muted-foreground">
            {player.name} still has steps to finish before the fee can be paid: {missing.map(([key]) => key).join(", ")}.
          </p>
        ) : null}

        {canPay ? (
          <div className="flex flex-col gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm">
              <p className="font-semibold text-foreground">Ready to pay</p>
              <p className="text-muted-foreground">{player.name} is ready. You pay once, on Stripe&apos;s secure page.</p>
            </div>
            <Button className="w-fit" disabled={pending} onClick={() => go(payForPlayerAction)}>
              <CreditCard className="size-4" aria-hidden />
              {pending ? "Opening the payment page…" : payment?.awaiting_confirmation ? "Continue to payment" : `Pay ${registration.fee?.amount}`}
            </Button>
          </div>
        ) : null}
        {registration.renewal.can_renew ? (
          <div className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm">
              <p className="font-semibold text-amber-900">Renewal is open</p>
              <p className="text-amber-800">The registration ends soon. Renewing gives another twelve months and is never automatic.</p>
            </div>
            <Button className="w-fit" disabled={pending} onClick={() => go(renewForPlayerAction)}>
              <RotateCcw className="size-4" aria-hidden />
              {pending ? "Opening the payment page…" : `Renew for ${registration.fee?.amount ?? ""}`}
            </Button>
          </div>
        ) : null}

        <p className="flex items-start gap-2 border-t pt-4 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          <span>{registration.refund_policy} You pay on Stripe&apos;s secure page; nothing is saved.</span>
        </p>
      </div>
    </Panel>
  )
}
