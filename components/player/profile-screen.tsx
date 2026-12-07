import { ArrowRight, Check, Footprints, Lock, Ruler, ShieldCheck, Trophy, UserRound, Zap } from "lucide-react"
import type { ReactNode } from "react"

import { formatDate } from "@/components/portal-ui/format"
import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { TransitionLink as Link } from "@/components/transitions/transition-link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import type { CareerEntry, RegistrationView } from "@/lib/registration/api"

const FOOT: Record<string, string> = { left: "Left", right: "Right", both: "Both feet" }

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("") || "?"
}

function years(entry: CareerEntry) {
  if (!entry.from_year && !entry.to_year) return null
  return `${entry.from_year ?? "?"} – ${entry.current ? "Present" : (entry.to_year ?? "?")}`
}

function Fact({ icon: Icon, label, value }: { icon: typeof Ruler; label: string; value: string | null }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
        <p className={`truncate text-sm font-semibold first-letter:uppercase ${value ? "text-foreground" : "text-muted-foreground"}`}>{value ?? "Not added"}</p>
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 text-sm first:pt-0 last:pb-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="max-w-[60%] text-right font-medium">{children}</dd>
    </div>
  )
}

function Text({ title, value }: { title: string; value: string | null | undefined }) {
  if (!value) return null
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{title}</h3>
      <p className="mt-1 text-sm leading-6 whitespace-pre-line">{value}</p>
    </div>
  )
}

/**
 * The football profile a verified club sees, from the player's own registration. Name, date of birth,
 * email and phone are personal details: they live in the account, not here.
 */
export function ProfileScreen({ name, avatar, registration }: { name: string; avatar?: string | null; registration: RegistrationView }) {
  const profile = registration.profile
  const career = profile?.career_history ?? []
  const current = career.find((entry) => entry.current) ?? null

  const strength = [
    { label: "Positions and preferred foot", done: Boolean(profile?.main_position && profile?.preferred_foot) },
    { label: "Height", done: Boolean(profile?.height_cm) },
    { label: "Availability", done: Boolean(profile?.availability) },
    { label: "Career history", done: career.length > 0 },
    { label: "Releasing club", done: Boolean(registration.releasing_club.name) },
    { label: "Playing style", done: Boolean(profile?.playing_style) },
    { label: "Profile photo", done: Boolean(avatar) || registration.photo.uploaded },
  ]
  const done = strength.filter((item) => item.done).length
  const percent = Math.round((done / strength.length) * 100)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="My Football Profile"
        description="What verified clubs see about you as a player: positions, attributes and career."
        actions={
          registration.editable ? (
            <Button asChild>
              <Link href="/player/registration">
                Edit in my registration
                <ArrowRight data-icon="inline-end" aria-hidden />
              </Link>
            </Button>
          ) : (
            <Badge variant="outline">
              <Lock className="size-3" aria-hidden /> Locked while your registration is {registration.live ? "live" : "with our team"}
            </Badge>
          )
        }
      />

      <section className="overflow-hidden rounded-2xl border bg-card">
        <div className="h-24 bg-[linear-gradient(135deg,#0e2a52_0%,#3222c2_100%)]" />
        <div className="flex flex-wrap items-end gap-5 px-6 pb-6">
          <Avatar className="-mt-12 size-24 border-4 border-card shadow-sm">
            {avatar ? <AvatarImage src={avatar} alt={`Photo of ${name}`} /> : null}
            <AvatarFallback className="bg-primary/10 text-2xl font-bold text-primary">{initials(name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 pt-3">
            <h3 className="truncate font-display text-xl font-extrabold tracking-tight">{name}</h3>
            <p className="text-sm text-muted-foreground">
              {profile?.main_position ?? "Position not added"}
              {current?.club ? ` · ${current.club}` : registration.releasing_club.name ? ` · ${registration.releasing_club.name}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant={registration.live ? "success" : "soft"}>{registration.live ? "Live to clubs" : registration.status_label}</Badge>
            {registration.live ? (
              <Badge variant="outline">
                <ShieldCheck className="size-3" aria-hidden /> Verified
              </Badge>
            ) : null}
          </div>
        </div>
        <div className="grid gap-3 border-t bg-muted/20 p-4 sm:grid-cols-2 xl:grid-cols-4">
          <Fact icon={UserRound} label="Position" value={profile?.main_position ? `${profile.main_position}${profile.secondary_position ? ` · ${profile.secondary_position}` : ""}` : null} />
          <Fact icon={Footprints} label="Preferred foot" value={profile?.preferred_foot ? (FOOT[profile.preferred_foot] ?? profile.preferred_foot) : null} />
          <Fact icon={Ruler} label="Height" value={profile?.height_cm ? `${profile.height_cm} cm` : null} />
          <Fact icon={Zap} label="Availability" value={profile?.availability ?? null} />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex flex-col gap-6">
          <Panel title="Playing profile" description="In your own words. Clubs read this first.">
            {profile?.playing_style || profile?.honours || profile?.representative_football || profile?.performance_notes ? (
              <div className="flex flex-col gap-5">
                <Text title="Playing style" value={profile?.playing_style} />
                <Text title="Honours" value={profile?.honours} />
                <Text title="Representative football" value={profile?.representative_football} />
                <Text title="Performance notes" value={profile?.performance_notes} />
              </div>
            ) : (
              <p className="rounded-xl border border-dashed bg-muted/30 p-4 text-sm text-muted-foreground">You have not added a playing style or honours yet.</p>
            )}
          </Panel>

          <Panel title="Career history" description="Clubs you have played for, newest first.">
            {career.length ? (
              <ol className="relative ml-2 flex flex-col gap-5 border-l pl-6">
                {[...career]
                  .sort((a, b) => (b.from_year ?? 0) - (a.from_year ?? 0))
                  .map((entry, index) => (
                    <li key={`${entry.club}-${index}`} className="relative">
                      <span className={`absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-card ${entry.current ? "bg-primary" : "bg-muted-foreground/40"}`} />
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold">{entry.club}</p>
                          <p className="text-sm text-muted-foreground">{[entry.category, entry.age_group, entry.positions?.join(", ")].filter(Boolean).join(" · ") || "Club"}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          {entry.current ? <Badge variant="success">Current</Badge> : null}
                          {years(entry) ? <span className="text-xs font-medium text-muted-foreground">{years(entry)}</span> : null}
                        </div>
                      </div>
                    </li>
                  ))}
              </ol>
            ) : (
              <p className="rounded-xl border border-dashed bg-muted/30 p-4 text-sm text-muted-foreground">No clubs added yet.</p>
            )}
          </Panel>
        </div>

        <div className="flex flex-col gap-6">
          <Panel title="Release and eligibility">
            <dl className="divide-y">
              <Row label="Releasing club">{registration.releasing_club.name ?? "-"}</Row>
              <Row label="Release date">{registration.releasing_club.release_date ? formatDate(registration.releasing_club.release_date) : "-"}</Row>
              <Row label="Nationality">{profile?.nationality ?? "-"}</Row>
              <Row label="Grassroots club">{profile?.nominated_grassroots_club ?? "-"}</Row>
              {registration.expires_at ? <Row label="Registration valid until">{formatDate(registration.expires_at)}</Row> : null}
            </dl>
          </Panel>

          <Panel title="Profile strength" description={`${done} of ${strength.length} complete`}>
            <Progress value={percent} />
            <p className="mt-2 text-right text-xs font-semibold text-primary">{percent}%</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              {strength.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className={item.done ? "flex size-4 items-center justify-center rounded-full bg-emerald-500 text-white" : "size-4 rounded-full border border-slate-300"}>
                    {item.done ? <Check className="size-3" aria-hidden /> : null}
                  </span>
                  <span className={item.done ? "text-muted-foreground" : "font-medium"}>{item.label}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <div className="flex items-start gap-3 rounded-2xl border bg-muted/30 p-4 text-sm">
            <Trophy className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <p className="text-muted-foreground">
              Your name, date of birth, email and phone are personal details, kept in your{" "}
              <Link href="/account/profile" className="font-medium text-primary hover:underline">
                account
              </Link>
              . They are not part of this football profile.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
