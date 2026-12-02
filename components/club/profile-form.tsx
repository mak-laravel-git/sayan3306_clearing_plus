"use client";

import {
  Building2,
  CalendarCheck,
  Globe,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { saveClubProfileAction } from "@/app/(club)/club/profile/actions";
import { FoundingBadge } from "@/components/club/club-overview";
import { formatDate } from "@/components/portal-ui/format";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { StatCard } from "@/components/portal-ui/stat-card";
import { SplitGrid, StatGrid } from "@/components/portal-ui/stat-grid";
import { RouteReady } from "@/components/transitions/route-ready";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import type { OwnClub } from "@/lib/clubs/types";

/** The club's contact details. Admins edit them; the name, league and email of the club are the platform's to change. */
export function ProfileForm({
  club,
  canEdit,
}: {
  club: OwnClub;
  canEdit: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [values, setValues] = useState({
    contact_name: club.contact_name ?? "",
    key_contact_role: club.key_contact_role ?? "",
    phone: club.phone ?? "",
    website: club.website ?? "",
    safeguarding_officer_name: club.safeguarding_officer_name ?? "",
    safeguarding_officer_email: club.safeguarding_officer_email ?? "",
    crest_url: club.crest_url ?? "",
  });

  const set =
    (key: keyof typeof values) =>
    (event: React.ChangeEvent<HTMLInputElement>) =>
      setValues((current) => ({ ...current, [key]: event.target.value }));
  const filled = Object.values(values).filter(
    (value) => value.trim() !== "",
  ).length;
  const percent = Math.round(
    ((filled + 3) / (Object.keys(values).length + 3)) * 100,
  );
  const crest = club.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col gap-6">
      <RouteReady />

      <PageHeader
        eyebrow="Club"
        title="Club profile"
        description={
          canEdit
            ? "How the Clearing+ team and your PPM reach your club."
            : "Your club admin keeps these up to date."
        }
      />

      <Card className="flex-row flex-wrap items-center gap-5 p-6">
        <Avatar className="size-20">
          {club.crest_url ? <AvatarImage src={club.crest_url} referrerPolicy="no-referrer" alt={`${club.name} crest`} className="object-contain" /> : null}
          <AvatarFallback className="bg-secondary text-2xl font-bold text-white">
            {crest}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl font-extrabold text-slate-900">
            {club.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            {club.league} · {club.country}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge variant={club.status === "active" ? "success" : "warning"}>
              {club.status === "active" ? "Active" : "Pre-registered"}
            </Badge>
            {club.founding_member ? <FoundingBadge /> : null}
            <Badge variant="neutral">Code {club.code}</Badge>
          </div>
        </div>
        <div className="w-full max-w-xs">
          <div className="mb-1.5 flex justify-between text-xs">
            <span className="text-muted-foreground">Profile complete</span>
            <span className="font-semibold text-primary">{percent}%</span>
          </div>
          <Progress value={percent} />
        </div>
      </Card>

      <StatGrid>
        <StatCard
          label="Status"
          value={club.status === "active" ? "Active" : "Pending"}
          icon={ShieldCheck}
          note="Club account"
          tone="success"
        />
        <StatCard
          label="Activated"
          value={formatDate(club.activated_at)}
          icon={CalendarCheck}
          note="Club joined Clearing+"
          tone="muted"
        />
        <StatCard
          label="Terms"
          value={club.terms.accepted_version ?? "—"}
          icon={Building2}
          note={
            club.terms.needs_acceptance ? "New version to accept" : "Up to date"
          }
          tone="muted"
        />
        <StatCard
          label="Contact"
          value={values.contact_name ? "Set" : "Missing"}
          icon={UserRound}
          note="Primary person for your PPM"
          tone="primary"
        />
      </StatGrid>

      <SplitGrid>
        <Panel
          title="Contact details"
          description="Used by your PPM and the platform team. Never shown to players."
        >
          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              startTransition(async () => {
                const result = await saveClubProfileAction(values);

                if (!result.ok) {
                  toast.error(result.message);
                  return;
                }

                toast.success(result.message);
                router.refresh();
              });
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="contact-name" label="Contact name">
                <Input
                  id="contact-name"
                  value={values.contact_name}
                  onChange={set("contact_name")}
                  disabled={!canEdit}
                  maxLength={160}
                />
              </Field>
              <Field id="contact-role" label="Role at the club">
                <Input
                  id="contact-role"
                  value={values.key_contact_role}
                  onChange={set("key_contact_role")}
                  disabled={!canEdit}
                  maxLength={120}
                  placeholder="Academy Director"
                />
              </Field>
              <Field id="contact-phone" label="Phone">
                <Input
                  id="contact-phone"
                  type="tel"
                  value={values.phone}
                  onChange={set("phone")}
                  disabled={!canEdit}
                  maxLength={48}
                />
              </Field>
              <Field id="contact-website" label="Website">
                <Input
                  id="contact-website"
                  type="url"
                  value={values.website}
                  onChange={set("website")}
                  disabled={!canEdit}
                  maxLength={255}
                  placeholder="https://"
                />
              </Field>
              <Field id="officer-name" label="Safeguarding officer">
                <Input id="officer-name" value={values.safeguarding_officer_name} onChange={set("safeguarding_officer_name")} disabled={!canEdit} maxLength={160} />
              </Field>
              <Field id="officer-email" label="Safeguarding officer email">
                <Input id="officer-email" type="email" value={values.safeguarding_officer_email} onChange={set("safeguarding_officer_email")} disabled={!canEdit} maxLength={254} />
              </Field>
              <Field id="crest-url" label="Crest image URL">
                <Input id="crest-url" type="url" value={values.crest_url} onChange={set("crest_url")} disabled={!canEdit} maxLength={512} placeholder="https://" />
              </Field>
            </div>

            {canEdit ? (
              <Button type="submit" disabled={pending}>
                {pending ? "Saving…" : "Save contact details"}
              </Button>
            ) : null}
          </form>
        </Panel>

        <Panel
          title="Club details"
          description="Managed by the Clearing+ team."
        >
          <dl className="flex flex-col gap-4 text-sm">
            <ReadOnly icon={Building2} label="Club" value={club.name} />
            <ReadOnly
              icon={Globe}
              label="League"
              value={`${club.league} · ${club.country}`}
            />
            <ReadOnly
              icon={Phone}
              label="Official email"
              value={club.official_email ?? "—"}
            />
          </dl>
        </Panel>
      </SplitGrid>
    </div>
  );
}

function ReadOnly({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Building2;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="truncate font-medium">{value}</dd>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}
