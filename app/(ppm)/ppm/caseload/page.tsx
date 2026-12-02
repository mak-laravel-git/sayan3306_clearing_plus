import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { requirePortal } from "@/lib/auth/dal"
import { getCaseload } from "@/lib/ppm/caseload"

export default async function CaseloadPage() {
  await requirePortal("ppm")
  const { players, clubs } = await getCaseload()

  return (
    <div className="space-y-6">
      <RouteReady />
      <PageHeader title="My caseload" description="Players and clubs currently assigned to you." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Players" description={`${players.length} assigned`}>
          {players.length ? <ul className="divide-y">
            {players.map(({ id, name }) => (
              <li key={id}><Link className="block py-3 font-medium text-primary hover:underline" href={`/ppm/caseload/players/${id}`}>{name}</Link></li>
            ))}
          </ul> : <p className="text-sm text-muted-foreground">You have no player assignments.</p>}
        </Panel>
        <Panel title="Clubs" description={`${clubs.length} assigned`}>
          {clubs.length ? <ul className="divide-y">
            {clubs.map(({ code, name }) => (
              <li key={code}><Link className="block py-3 font-medium text-primary hover:underline" href={`/ppm/caseload/clubs/${encodeURIComponent(code)}`}>{name}</Link></li>
            ))}
          </ul> : <p className="text-sm text-muted-foreground">You have no club assignments.</p>}
        </Panel>
      </div>
    </div>
  )
}
