import type { Route } from "next"
import { Handshake, MessageSquare, ShieldCheck, UserRound } from "lucide-react"
import Image from "next/image"

import {
  ActivityFeed,
  DashboardSectionCard,
  PortalWelcomeBanner,
  StatCard,
  StatCardGrid,
} from "@/components/portal/portal-dashboard"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { peoplePortraits } from "@/content/images"
import { requirePortal } from "@/lib/auth/dal"

export default async function GuardianDashboardPage() {
  const user = await requirePortal("guardian")
  const firstName = user.name.split(" ")[0] ?? user.name

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="Guardian workspace"
        title={`Hello, ${firstName}`}
        subtitle="Stay on top of consent, claims and PPM conversations for your linked player."
        actions={
          <>
            <Link href={"/guardian/consent" as Route} className="inline-flex min-h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-cp-navy">
              Manage consent
            </Link>
            <Link href={"/guardian/messages" as Route} className="inline-flex min-h-10 items-center rounded-full border border-white/40 px-5 text-sm font-semibold text-white hover:bg-white/10">
              Message PPM
            </Link>
          </>
        }
      />

      <StatCardGrid>
        <StatCard label="Linked player" value="1" icon={UserRound} />
        <StatCard label="Active Claims" value="2" icon={Handshake} />
        <StatCard label="Your consent" value="Approved" icon={ShieldCheck} />
        <StatCard label="Unread messages" value="1" icon={MessageSquare} />
      </StatCardGrid>

      <div className="grid gap-4 xl:grid-cols-2">
        <DashboardSectionCard title="Linked player">
          <div className="flex items-center gap-3">
            <Image
              src={peoplePortraits.jordanEllis}
              alt=""
              width={48}
              height={48}
              className="size-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">Jordan Ellis (17)</p>
              <p className="text-sm text-muted-foreground">Striker · Redbank Town Academy · In discussions</p>
            </div>
          </div>
          <Link href={"/guardian/progress" as Route} className="mt-4 inline-flex text-sm font-semibold text-cp-primary hover:underline">
            View progress
          </Link>
        </DashboardSectionCard>
        <DashboardSectionCard title="What's happening next">
          <p className="text-sm text-muted-foreground">
            CLM-2043 · Castleton Athletic · Scholarship — family call with PPM Thursday 6:00pm.
          </p>
          <Link href={"/guardian/claims" as Route} className="mt-4 inline-flex text-sm font-semibold text-cp-primary hover:underline">
            Open claim notifications
          </Link>
        </DashboardSectionCard>
      </div>

      <DashboardSectionCard title="Recent activity">
        <ActivityFeed
          items={[
            { title: "Consent reconfirmed for profile visibility", meta: "Today", tone: "success" },
            { title: "New claim notification", meta: "Castleton Athletic · scholarship", tone: "info" },
            { title: "PPM message received", meta: "Priya Nair · yesterday", tone: "default" },
          ]}
        />
      </DashboardSectionCard>
    </div>
  )
}
