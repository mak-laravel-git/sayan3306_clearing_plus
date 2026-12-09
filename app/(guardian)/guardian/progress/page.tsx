import { CalendarCheck, Check, CircleDashed, ShieldCheck, Wallet } from "lucide-react"
import type { ReactNode } from "react"

import { formatDate } from "@/components/portal-ui/format"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { getGuardedPlayers, getGuardianProgress } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

const STEP_LABEL: Record<string, string> = {
  profile: "Football profile",
  club: "Releasing club and fee",
  documents: "Documents",
  photo: "Photo",
  guardian: "Guardian",
  payment: "Fee paid",
}

function Tile({ icon: Icon, label, children }: { icon: typeof Wallet; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="min-w-0 text-sm">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
        <div className="mt-0.5">{children}</div>
      </div>
    </div>
  )
}

export default async function Page() {
  await requirePortal("guardian")
  const players = await getGuardedPlayers()
  const progress = await Promise.all(players.map((player) => getGuardianProgress(player.id)))

  return (
    <div className="flex flex-col gap-6">
      <RouteReady />
      <PageHeader eyebrow="Guardian" title="Player progress" description="Where each young player's registration stands, the fee and your consent." />

      {progress.length === 0 ? (
        <Panel title="No players linked">
          <p className="text-sm text-muted-foreground">Open the link in a player&apos;s invitation email to be linked.</p>
        </Panel>
      ) : null}

      {progress.map(({ player, registration, consent }) => {
        const steps = Object.entries(registration.steps).filter(([, step]) => step.applies)
        const done = steps.filter(([, step]) => step.done).length
        const percent = steps.length ? Math.round((done / steps.length) * 100) : 0

        return (
          <Panel
            key={player.id}
            title={player.name}
            description={`${done} of ${steps.length} registration steps done`}
            action={<Badge variant={registration.live ? "success" : "soft"}>{registration.live ? "Live to clubs" : registration.status_label}</Badge>}
          >
            <div className="flex flex-col gap-5">
              <div>
                <div className="mb-1.5 flex justify-between text-xs font-medium text-muted-foreground">
                  <span>Registration</span>
                  <span>{percent}%</span>
                </div>
                <Progress value={percent} />
              </div>

              <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {steps.map(([key, step]) => (
                  <li key={key} className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${step.done ? "bg-emerald-50/50" : "bg-card"}`}>
                    {step.done ? <Check className="size-4 shrink-0 text-emerald-600" aria-hidden /> : <CircleDashed className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
                    <span className={step.done ? "font-medium" : "text-muted-foreground"}>{STEP_LABEL[key] ?? key}</span>
                  </li>
                ))}
              </ul>

              {registration.decision_reason ? <p className="rounded-xl border-l-4 border-amber-400 bg-amber-50 p-3 text-sm text-amber-900">Reason given: {registration.decision_reason}</p> : null}

              <div className="grid gap-3 md:grid-cols-3">
                <Tile icon={Wallet} label="Fee">
                  {registration.fee ? (
                    <>
                      <p className="font-semibold">{registration.fee.amount}</p>
                      <p className="text-xs text-muted-foreground">{registration.fee.reason_label}</p>
                    </>
                  ) : (
                    <p className="text-muted-foreground">Not worked out yet. It follows from the releasing club.</p>
                  )}
                  {registration.payment ? (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {registration.payment.refunded_at
                        ? `Refunded ${formatDate(registration.payment.refunded_at)}`
                        : registration.payment.paid_at
                          ? `Paid ${formatDate(registration.payment.paid_at)}`
                          : registration.payment.status}
                    </p>
                  ) : null}
                </Tile>

                <Tile icon={ShieldCheck} label="Your consent">
                  <p className="font-semibold">{consent.given ? "Given" : "Not given"}</p>
                  {consent.given ? null : <p className="text-xs text-muted-foreground">The profile stays hidden from clubs.</p>}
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
                </Tile>

                <Tile icon={CalendarCheck} label="Valid until">
                  {registration.expires_at ? <p className="font-semibold">{formatDate(registration.expires_at)}</p> : <p className="text-muted-foreground">Starts once approved.</p>}
                </Tile>
              </div>

              <p className="border-t pt-4 text-xs text-muted-foreground">{registration.refund_policy}</p>
            </div>
          </Panel>
        )
      })}
    </div>
  )
}
