import { Check, CircleDashed } from "lucide-react"

import { formatDate } from "@/components/portal-ui/format"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { Badge } from "@/components/ui/badge"
import { getGuardedPlayers, getGuardianProgress } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

const STEP_LABEL: Record<string, string> = {
  profile: "Football profile",
  club: "Releasing club and fee",
  documents: "Papers",
  photo: "Photo",
  guardian: "Guardian",
  payment: "Fee paid",
}

export default async function Page() {
  await requirePortal("guardian")
  const players = await getGuardedPlayers()
  const progress = await Promise.all(players.map((player) => getGuardianProgress(player.id)))

  return (
    <div className="flex flex-col gap-6">
      <RouteReady />
      <PageHeader eyebrow="Guardian" title="Player progress" description="Where each young player's registration stands, the fee and your consent." />

      {progress.length === 0 ? <Panel title="No players linked"><p className="text-sm text-muted-foreground">Open the link in a player&apos;s invitation email to be linked.</p></Panel> : null}

      {progress.map(({ player, registration, consent }) => (
        <Panel
          key={player.id}
          title={player.name}
          action={<Badge variant={registration.live ? "success" : "soft"}>{registration.live ? "Live to clubs" : registration.status_label}</Badge>}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-sm font-semibold">Registration steps</h3>
              <ul className="flex flex-col gap-2">
                {Object.entries(registration.steps)
                  .filter(([, step]) => step.applies)
                  .map(([key, step]) => (
                    <li key={key} className="flex items-center gap-2 text-sm">
                      {step.done ? <Check className="size-4 text-emerald-600" aria-hidden /> : <CircleDashed className="size-4 text-muted-foreground" aria-hidden />}
                      <span className={step.done ? "" : "text-muted-foreground"}>{STEP_LABEL[key] ?? key}</span>
                    </li>
                  ))}
              </ul>
              {registration.decision_reason ? <p className="mt-3 text-sm text-muted-foreground">Reason given: {registration.decision_reason}</p> : null}
            </div>

            <div className="flex flex-col gap-4 text-sm">
              <div>
                <h3 className="mb-1 font-semibold">Fee</h3>
                {registration.fee ? (
                  <p>
                    {registration.fee.amount} <span className="text-muted-foreground">({registration.fee.reason_label})</span>
                  </p>
                ) : (
                  <p className="text-muted-foreground">Not worked out yet. It follows from the releasing club.</p>
                )}
                {registration.payment ? (
                  <p className="text-muted-foreground">
                    {registration.payment.refunded_at
                      ? `Refunded ${formatDate(registration.payment.refunded_at)}`
                      : registration.payment.paid_at
                        ? `Paid ${formatDate(registration.payment.paid_at)}`
                        : registration.payment.status}
                  </p>
                ) : null}
                <p className="mt-1 text-xs text-muted-foreground">{registration.refund_policy}</p>
              </div>
              <div>
                <h3 className="mb-1 font-semibold">Your consent</h3>
                <p>{consent.given ? "Given" : "Not given, so the profile stays hidden."}</p>
                {consent.history.length ? (
                  <ul className="mt-1 text-xs text-muted-foreground">
                    {consent.history.map((entry, index) => (
                      <li key={index}>
                        Given {formatDate(entry.granted_at)}
                        {entry.withdrawn_at ? `, withdrawn ${formatDate(entry.withdrawn_at)}` : ""} · terms {entry.terms_version}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {registration.expires_at ? <p className="text-xs text-muted-foreground">Registration valid until {formatDate(registration.expires_at)}.</p> : null}
            </div>
          </div>
        </Panel>
      ))}
    </div>
  )
}
