import { PortalWelcomeBanner, DashboardSectionCard } from "@/components/portal/portal-dashboard"
import { requirePortal } from "@/lib/auth/dal"

const rows = [
  ["Item", "Status", "Updated"],
  ["Profile photo", "Approved", "2 days ago"],
  ["Highlight reel #1", "In moderation", "Today"],
  ["Academy history", "Verified", "1 week ago"]
]

export default async function Page() {
  await requirePortal("player")

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner eyebrow="Player" title="My Football Profile" subtitle="Career history, positions and profile photo." />
      <DashboardSectionCard title="My Football Profile">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="border-b text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th className="py-3 font-medium">{rows[0][0]}</th>
                <th className="py-3 font-medium">{rows[0][1]}</th>
                <th className="py-3 font-medium">{rows[0][2]}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.slice(1).map((row) => (
                <tr key={row[0]}>
                  <td className="py-3 font-medium">{row[0]}</td>
                  <td className="py-3">
                    <span className="rounded-full bg-cp-primary/15 px-2.5 py-1 text-xs font-semibold text-cp-navy">
                      {row[1]}
                    </span>
                  </td>
                  <td className="py-3 text-muted-foreground">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardSectionCard>
    </div>
  )
}
