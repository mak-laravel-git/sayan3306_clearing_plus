import type { Route } from "next";
import { Eye, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";

import {
  ActivityFeed,
  DashboardSectionCard,
  PortalWelcomeBanner,
  StatCard,
  StatCardGrid,
} from "@/components/portal/portal-dashboard";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { peoplePortraits } from "@/content/images";
import { SetupHub } from "@/components/player/setup-hub";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { requirePortal } from "@/lib/auth/dal";
import { getRegistration } from "@/lib/registration/api";

export default async function PlayerDashboardPage() {
  const user = await requirePortal("player");
  const firstName = user.name.split(" ")[0] ?? user.name;

  if (!user.requirements?.registration?.live) {
    const registration = await getRegistration();

    return <SetupHub firstName={firstName} registration={registration} />;
  }

  const registration = await getRegistration();
  const validUntil = registration.expires_at
    ? new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(registration.expires_at))
    : null;

  return (
    <div className="flex flex-col gap-6">
      <PortalWelcomeBanner
        eyebrow="Player · Overview"
        title={`Welcome back, ${firstName}`}
        subtitle="Your profile is 82% complete. Add a second highlight video to stand out to verified clubs."
        actions={
          <>
            <Link
              href={"/player/profile" as Route}
              className="inline-flex min-h-10 items-center rounded-full bg-white px-5 text-sm font-semibold text-secondary"
            >
              Complete profile
            </Link>
            <Link
              href={"/player/claims" as Route}
              className="inline-flex min-h-10 items-center rounded-full border border-white/40 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              View my Claims
            </Link>
          </>
        }
        aside={
          <div className="rounded-full border-4 border-primary/40 bg-white/10 px-6 py-5 text-center backdrop-blur">
            <p className="font-display text-3xl font-bold">82%</p>
            <p className="text-[0.65rem] font-semibold tracking-wide uppercase text-white/70">
              Complete
            </p>
          </div>
        }
      />

      <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <PreviewBadge /> Profile views, shortlists, Claims, your Placement
        Manager and recent activity are sample data until clubs and Claims go
        live. Registration is real.
      </p>

      <StatCardGrid>
        <StatCard
          label="Profile views (30 days)"
          value="186"
          hint="▲ 24% vs last month"
          icon={Eye}
        />
        <StatCard
          label="Shortlisted by clubs"
          value="6"
          hint="▲ 2 this week"
          icon={Sparkles}
        />
        <StatCard
          label="Active Claims"
          value="2"
          hint="1 awaiting PPM review"
          icon={Handshake}
        />
        <StatCard
          label="Registration"
          value={registration.status_label}
          hint={
            validUntil ? `Admin fee valid to ${validUntil}` : "Admin fee paid"
          }
          icon={ShieldCheck}
        />
      </StatCardGrid>

      <div className="grid gap-4 xl:grid-cols-2">
        <DashboardSectionCard title="Latest Claim">
          <p className="text-sm text-muted-foreground">
            CLM-2051 · Ashford Rovers FC · Trial invitation
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Submitted",
              "PPM Review",
              "Approved",
              "Trial & Club Negotiations",
              "Placement",
            ].map((step, i) => (
              <span
                key={step}
                className={`rounded-full px-2.5 py-1 text-[0.7rem] font-medium ${i <= 1 ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}
              >
                {step}
              </span>
            ))}
          </div>
          <Link
            href={"/player/claims" as Route}
            className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
          >
            View details
          </Link>
        </DashboardSectionCard>

        <DashboardSectionCard title="Your Player Placement Manager">
          <div className="flex items-center gap-3">
            <Image
              src={peoplePortraits.sarahOkafor}
              alt=""
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-semibold">Sarah Okafor</p>
              <p className="truncate text-sm text-muted-foreground">
                Senior PPM · North & Midlands
              </p>
            </div>
          </div>
          <Link
            href={"/player/messages" as Route}
            className="mt-4 inline-flex min-h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white"
          >
            Message Sarah
          </Link>
        </DashboardSectionCard>
      </div>

      <DashboardSectionCard title="Recent activity">
        <ActivityFeed
          items={[
            {
              title: "Ashford Rovers FC submitted a Claim",
              meta: "CLM-2051 · Trial invitation · today",
              tone: "info",
            },
            {
              title: "Highlight video submitted for moderation",
              meta: "Training: Passing Patterns · yesterday",
              tone: "default",
            },
            {
              title: "Kingsmere United Claim approved by PPM",
              meta: "CLM-2040 · 18 Feb 2026",
              tone: "success",
            },
            {
              title: "Profile verified",
              meta: "Identity and academy history confirmed · 15 Jan 2026",
              tone: "success",
            },
          ]}
        />
      </DashboardSectionCard>
    </div>
  );
}
