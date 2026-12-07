"use client"

import { Clock } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState, useTransition } from "react"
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
        <div role="status" className="flex items-start gap-4 rounded-2xl border border-sky-200 bg-sky-50 p-5 text-sky-900">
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

function PlayerFee({ entry }: { entry: GuardianRegistration }) {
  const router = useRouter()
  const [pending, start] = useTransition()
  const { player, registration } = entry
  const payment = registration.payment
  const canPay = registration.status === "awaiting_payment" && registration.fee !== null
  const missing = Object.entries(registration.steps).filter(([key, step]) => key !== "payment" && step.applies && !step.done)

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
    <Panel title={player.name} action={<Badge variant={registration.live ? "success" : "soft"}>{registration.status_label}</Badge>}>
      <dl className="grid max-w-md gap-2 text-sm">
        <div className="flex justify-between"><dt className="text-muted-foreground">Fee</dt><dd className="font-semibold">{registration.fee ? `${registration.fee.amount} (${registration.fee.reason_label})` : "Not worked out yet"}</dd></div>
        {payment?.paid_at ? <div className="flex justify-between"><dt className="text-muted-foreground">Paid</dt><dd>{formatDate(payment.paid_at)}{payment.paid_by ? ` by ${payment.paid_by}` : ""}</dd></div> : null}
        {payment?.refunded_at ? <div className="flex justify-between"><dt className="text-muted-foreground">Refunded</dt><dd>{formatDate(payment.refunded_at)}{payment.refund_status === "pending" ? " (on its way)" : ""}</dd></div> : null}
        {registration.expires_at ? <div className="flex justify-between"><dt className="text-muted-foreground">Valid until</dt><dd>{formatDate(registration.expires_at)}</dd></div> : null}
      </dl>

      {payment?.status === "failed" ? <p className="mt-3 text-sm text-red-700">The last payment did not go through. Nothing was charged.</p> : null}
      {payment?.refund_status === "failed" ? <p className="mt-3 text-sm text-amber-700">We are sorting out the refund and will email you.</p> : null}

      {canPay ? (
        <Button className="mt-4 w-fit" disabled={pending} onClick={() => go(payForPlayerAction)}>
          {pending ? "Opening the payment page…" : payment?.awaiting_confirmation ? "Continue to payment" : `Pay ${registration.fee?.amount}`}
        </Button>
      ) : null}
      {registration.status === "draft" ? (
        <p className="mt-3 text-sm text-muted-foreground">
          {player.name} still has steps to finish before the fee can be paid: {missing.map(([key]) => key).join(", ")}.
        </p>
      ) : null}
      {registration.renewal.can_renew ? (
        <div className="mt-4">
          <p className="mb-2 text-sm text-muted-foreground">The registration ends soon. Renewing gives another twelve months and is never automatic.</p>
          <Button className="w-fit" disabled={pending} onClick={() => go(renewForPlayerAction)}>
            {pending ? "Opening the payment page…" : `Renew for ${registration.fee?.amount ?? ""}`}
          </Button>
        </div>
      ) : null}
      <p className="mt-4 text-xs text-muted-foreground">{registration.refund_policy} You pay on Stripe&apos;s secure page; nothing is saved.</p>
    </Panel>
  )
}
