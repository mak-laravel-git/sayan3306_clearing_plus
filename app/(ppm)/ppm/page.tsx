import { CalendarClock, ClipboardCheck, Inbox, Siren, Briefcase } from "lucide-react";

import { RoleDashboard } from "@/components/portal/role-dashboard";
import { ppmAssignments } from "@/lib/account/api";
import { requirePortal } from "@/lib/auth/dal";

export default async function PpmDashboardPage() {
  const user = await requirePortal("ppm");
  const assigned = await ppmAssignments();

  return (
    <RoleDashboard
      user={user}
      top={
        <section className="rounded-lg border p-4 text-sm">
          <h2 className="font-medium">Assigned to you</h2>
          {assigned.players.length === 0 && assigned.clubs.length === 0 ? (
            <p className="text-muted-foreground">Nothing is assigned to you yet. The platform team assigns players and clubs.</p>
          ) : (
            <ul className="mt-2 space-y-1">
              {assigned.players.map((player) => (
                <li key={`p${player.id}`}>Player: {player.name}</li>
              ))}
              {assigned.clubs.map((club) => (
                <li key={club.code}>Club: {club.name}</li>
              ))}
            </ul>
          )}
        </section>
      }
      eyebrow="Player placement manager"
      title={`Welcome, ${user.name}`}
      intro="You work only on the claims and players assigned to you. This is where your queue, your conversations and your follow-ups will be."
      sections={[
        { title: "Claim queue", description: "New claims, claims waiting for a player discussion, holds and trials.", icon: Inbox, items: ["New claims", "Awaiting discussion", "Holds"] },
        { title: "Credibility review", description: "Approve or reject a claim, with the reason on record.", icon: ClipboardCheck, items: ["Review a claim", "Reasons"] },
        { title: "Conversations", description: "Separate threads with clubs and with players and guardians.", icon: CalendarClock, items: ["Club threads", "Player and guardian threads"] },
        { title: "Job+ work", description: "CV reviews, introductions and the 30 and 90 day check-ins.", icon: Briefcase, items: ["CV review", "Introductions", "Follow-ups"] },
        { title: "Safeguarding", description: "Concerns raised on a profile or a conversation.", icon: Siren, items: ["Open concerns"] },
      ]}
    />
  );
}
