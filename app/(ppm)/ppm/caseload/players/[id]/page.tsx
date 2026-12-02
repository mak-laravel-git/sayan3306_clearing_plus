import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { requirePortal } from "@/lib/auth/dal"
import { getAssignedPlayer } from "@/lib/ppm/caseload"

export default async function AssignedPlayerPage({ params }: PageProps<"/ppm/caseload/players/[id]">) {
  const [, { id }] = await Promise.all([requirePortal("ppm"), params])
  const player = await getAssignedPlayer(id)
  const fields = [
    { label: "Email", value: player.email },
    { label: "Age band", value: player.is_minor ? "Under 18" : "18 or over" },
    { label: "Profile visibility", value: player.visible ? "Visible" : "Hidden" },
    { label: "Account status", value: player.suspended ? "Suspended" : "Active" },
  ]

  return (
    <div className="space-y-6">
      <RouteReady />
      <Link href="/ppm/caseload" className="text-sm font-medium text-primary hover:underline">Back to my caseload</Link>
      <PageHeader title={player.name} eyebrow="Player assignment" />
      <Panel title="Player details">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.label}><dt className="text-muted-foreground">{field.label}</dt><dd className="mt-1 break-words font-medium">{field.value}</dd></div>
          ))}
        </dl>
      </Panel>
    </div>
  )
}
