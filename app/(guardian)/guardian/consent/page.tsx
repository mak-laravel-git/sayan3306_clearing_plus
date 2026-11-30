import { Badge } from "@/components/ui/badge"
import { ConsentActions } from "@/components/guardian/consent-actions"
import { Panel } from "@/components/portal-ui/panel"
import { WelcomeBanner } from "@/components/portal-ui/welcome-banner"
import { getGuardedPlayers } from "@/lib/account/api"
import { requirePortal } from "@/lib/auth/dal"

export default async function GuardianConsentPage() {
  await requirePortal("guardian")
  const players = await getGuardedPlayers()

  return (
    <div className="flex flex-col gap-6">
      <WelcomeBanner
        eyebrow="Guardian · Consent"
        title="Guardian Consent"
        description="Approve what verified clubs can see. Under-18 visibility and Job+ opt-in always need your say."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {players.length === 0 ? (
          <Panel title="No linked players">
            <p className="text-sm text-muted-foreground">You have no linked players yet.</p>
          </Panel>
        ) : (
          players.map((player) => (
            <Panel
              key={player.id}
              title={player.name}
              description="Name, photo and career profile for verified clubs after platform checks."
              action={
                <Badge variant={player.consent_given ? "success" : "warning"}>
                  {player.consent_given ? "Approved" : "Action needed"}
                </Badge>
              }
            >
              <div className="flex items-center justify-between gap-4 rounded-lg bg-muted/60 px-4 py-3 text-sm">
                <span>Profile visibility</span>
                <span className="font-semibold text-foreground">{player.visible ? "Visible to clubs" : "Hidden"}</span>
              </div>
              <div className="mt-4 flex justify-end">
                <ConsentActions playerId={player.id} consentGiven={player.consent_given} />
              </div>
            </Panel>
          ))
        )}
      </div>
    </div>
  )
}
