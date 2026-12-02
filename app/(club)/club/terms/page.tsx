import { TermsBanner } from "@/components/club/terms-banner"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { RouteReady } from "@/components/transitions/route-ready"
import { hasPermission, requirePermission } from "@/lib/auth/dal"
import { getClubTerms, getOwnClub } from "@/lib/clubs/club"

export default async function ClubTermsPage() {
  const user = await requirePermission("club.view", "club")
  const club = await getOwnClub()
  const terms = club.terms.current_version ? await getClubTerms() : null

  return (
    <div className="space-y-6">
      <RouteReady />
      <PageHeader title="Club Terms" description={terms ? `Version ${terms.version}` : "Club Terms are awaiting publication."} />
      {terms ? (
        <>
          <Panel title={terms.title}>
            <div className="max-w-prose whitespace-pre-line text-sm leading-7">{terms.body}</div>
          </Panel>
          <TermsBanner version={terms.accepted ? null : terms.version} canAccept={hasPermission(user, "club.terms.accept")} showTermsLink={false} />
        </>
      ) : null}
    </div>
  )
}
