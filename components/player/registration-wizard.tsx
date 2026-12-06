"use client";

import { RegistrationPhotoStep } from "@/components/player/registration-photo-step";
import { AlertTriangle, BadgeCheck, Check, Clock, Lock, Plus, Trash2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { jobPlusAction, payAction, resubmitAction, saveClubAction, saveProfileAction } from "@/app/(player)/player/registration/actions";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DateField } from "@/components/forms/date-field";
import { ComboboxField } from "@/components/forms/combobox-field";
import { Flag } from "@/components/forms/flag";
import { SelectField } from "@/components/forms/select-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ActionResult } from "@/lib/actions/result";
import type { CareerEntry, RegistrationView, StepKey } from "@/lib/registration/api";
import type { DirectoryClub } from "@/lib/clubs/types";
import { AGE_GROUPS, AVAILABILITY, CATEGORIES, MAX_POSITIONS_PER_CLUB, POSITIONS, countryNames } from "@/lib/football-options";


const STEP_LABEL: Record<StepKey, string> = {
  profile: "Football profile",
  club: "Releasing club",
  documents: "Documents",
  photo: "Photo",
  guardian: "Guardian",
  payment: "Review & pay",
};

function useRun() {
  const router = useRouter();
  const [pending, start] = useTransition();

  function run(work: () => Promise<ActionResult>, onDone?: () => void) {
    start(async () => {
      const result = await work();
      if (result.ok) {
        toast.success(result.message);
        router.refresh();
        onDone?.();
      } else {
        toast.error(result.message);
      }
    });
  }

  return { run, pending };
}

export function RegistrationWizard({ registration }: { registration: RegistrationView }) {
  const steps = (Object.keys(STEP_LABEL) as StepKey[]).filter((key) => registration.steps[key].applies);
  const nextIndex = registration.next_step ? steps.indexOf(registration.next_step) : steps.length - 1;
  // The open step lives in the address (?step=photo), so a reload or a shared link comes back to the same one.
  const asked = useSearchParams().get("step");
  const [selected, setSelectedState] = useState<StepKey>(() =>
    steps.includes(asked as StepKey) ? (asked as StepKey) : (steps[Math.max(nextIndex, 0)] ?? "profile"),
  );
  const setSelected = (key: StepKey) => {
    setSelectedState(key);
    window.history.replaceState(null, "", `?step=${key}`);
  };
  const editing = registration.editable;

  // After a save the server moves "next step" on; follow it so the person never has to hunt.
  const lastNext = useRef(registration.next_step);
  useEffect(() => {
    if (registration.next_step && registration.next_step !== lastNext.current) setSelected(registration.next_step);
    lastNext.current = registration.next_step;
  }, [registration.next_step]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Registration"
        description="Complete each step at your own pace. You pay the Annual Player Registration Admin Fee when you submit, and it is refunded in full if your registration is not approved."
        actions={<Badge variant={registration.live ? "success" : "warning"}>{registration.status_label}</Badge>}
      />

      <StatusBanner registration={registration} />

      {editing ? (
        <>
          <Panel contentClassName="pt-2">
            <WizardSteps
              steps={steps.map((key) => ({ key, label: STEP_LABEL[key], done: registration.steps[key].done }))}
              selected={selected}
              onSelect={setSelected}
            />
          </Panel>

          {selected === "profile" ? <ProfileStep registration={registration} /> : null}
          {selected === "club" ? <ClubStep registration={registration} /> : null}
          {selected === "documents" ? (
            <LinkStep done={registration.steps.documents.done} title="Documents" body="Upload a photo ID and your release letter (PDF, JPG, PNG or HEIC, up to 10 MB each). You can also add proof of your academy history. Everything stays private and is checked before it counts." href="/player/documents" cta="Open my documents" />
          ) : null}
          {selected === "photo" ? <RegistrationPhotoStep registration={registration} /> : null}
          {selected === "guardian" ? (
            <LinkStep done={registration.steps.guardian.done} title="Guardian" body="Because you are under 18, a parent or guardian has to be invited. The link works for 48 hours. Your registration cannot be approved until they give consent." href="/player/guardians" cta="Invite a guardian" />
          ) : null}
          {selected === "payment" ? <PayStep registration={registration} /> : null}
        </>
      ) : null}

      {registration.status === "changes_requested" ? <ResubmitPanel registration={registration} /> : null}

      {registration.status === "submitted" || registration.status === "approved" || registration.status === "changes_requested" ? (
        <SummaryPanel registration={registration} />
      ) : null}

      {registration.editable ? <JobPlusCard registration={registration} /> : null}
    </div>
  );
}

/** One row of steps that is also the way to move between them: a tick for done, a ring for the one open. */
function WizardSteps({ steps, selected, onSelect }: { steps: { key: StepKey; label: string; done: boolean }[]; selected: StepKey; onSelect: (key: StepKey) => void }) {
  const position = Math.max(steps.findIndex((step) => step.key === selected), 0);

  return (
    <nav aria-label="Registration steps">
      <ol className="flex items-start">
        {steps.map((step, index) => {
          const active = step.key === selected;

          return (
            <li key={step.key} className="relative flex flex-1 justify-center">
              {index > 0 ? (
                <span aria-hidden className={`absolute top-[1.125rem] right-1/2 h-0.5 w-full -translate-y-1/2 ${steps[index - 1].done ? "bg-primary" : "bg-border"}`} />
              ) : null}
              <button
                type="button"
                onClick={() => onSelect(step.key)}
                aria-current={active ? "step" : undefined}
                className="group relative z-10 flex flex-col items-center gap-1.5 rounded-lg px-1 pb-1 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition ${
                    step.done
                      ? "border-primary bg-primary text-primary-foreground"
                      : active
                        ? "border-primary bg-card text-primary ring-4 ring-primary/15"
                        : "border-border bg-card text-muted-foreground group-hover:border-primary/50"
                  } ${step.done && active ? "ring-4 ring-primary/20" : ""}`}
                >
                  {step.done ? <Check className="size-4" aria-hidden /> : index + 1}
                </span>
                <span className={`hidden text-center text-xs leading-4 font-medium sm:block ${active ? "text-foreground" : "text-muted-foreground"}`}>{step.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-center text-sm font-semibold sm:hidden" aria-live="polite">
        Step {position + 1} of {steps.length} · {steps[position]?.label}
      </p>
    </nav>
  );
}

function StatusBanner({ registration }: { registration: RegistrationView }) {
  const { status } = registration;
  let tone = "border-slate-200 bg-slate-50 text-slate-700";
  let icon: ReactNode = <Clock className="size-4" aria-hidden />;
  let title = "";
  let text = "";

  if (status === "submitted") {
    title = "Your registration is with our team";
    text = "We check your papers and profile. You will get an email as soon as there is a decision. Your fee is refunded in full if it is not approved.";
  } else if (status === "changes_requested") {
    tone = "border-amber-200 bg-amber-50 text-amber-900";
    icon = <AlertTriangle className="size-4" aria-hidden />;
    title = "We need a few changes";
    text = registration.decision_reason ?? "Please update the points we sent you and send it back.";
  } else if (status === "approved") {
    tone = "border-emerald-200 bg-emerald-50 text-emerald-900";
    icon = <BadgeCheck className="size-4" aria-hidden />;
    title = registration.live ? "You are registered" : "Approved, waiting for guardian consent";
    text = registration.live
      ? `Your registration is valid until ${registration.expires_at ? new Date(registration.expires_at).toLocaleDateString("en-GB", { dateStyle: "long" }) : "next year"}.`
      : "Your profile goes live as soon as a guardian gives consent.";
  } else if (status === "rejected") {
    tone = "border-red-200 bg-red-50 text-red-900";
    icon = <AlertTriangle className="size-4" aria-hidden />;
    title = "Your registration was not approved";
    text = `${registration.decision_reason ?? ""} ${registration.payment?.status === "refunded" ? "Your fee has been refunded in full." : ""}`.trim();
  } else if (status === "expired") {
    title = "Your registration has expired";
    text = "We will send you an invitation to renew.";
  } else {
    return null;
  }

  return (
    <div role="status" className={`flex items-start gap-3 rounded-xl border p-4 ${tone}`}>
      <span className="mt-0.5">{icon}</span>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-sm">{text}</p>
      </div>
    </div>
  );
}

function ProfileStep({ registration }: { registration: RegistrationView }) {
  const { run, pending } = useRun();
  const saved = registration.profile;
  const countries = useMemo(() => countryNames(), []);
  const [form, setForm] = useState({
    nationality: saved?.nationality ?? "",
    main_position: saved?.main_position ?? "",
    secondary_position: saved?.secondary_position ?? "",
    preferred_foot: saved?.preferred_foot ?? "",
    height_cm: saved?.height_cm ? String(saved.height_cm) : "",
    availability: saved?.availability ?? "",
    playing_style: saved?.playing_style ?? "",
    honours: saved?.honours ?? "",
    representative_football: saved?.representative_football ?? "",
    performance_notes: saved?.performance_notes ?? "",
    nominated_grassroots_club: saved?.nominated_grassroots_club ?? "",
  });
  const [career, setCareer] = useState<CareerEntry[]>(saved?.career_history?.length ? saved.career_history : [{ club: "" }]);
  const set = (key: keyof typeof form) => (event: { target: { value: string } }) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const choose = (key: keyof typeof form) => (value: string) => setForm((current) => ({ ...current, [key]: value }));
  const setRow = (index: number, patch: Partial<CareerEntry>) => setCareer((rows) => rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  const thisYear = new Date().getFullYear();

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!form.main_position) return void toast.error("Choose your main position from the list.");
    if (!form.nationality) return void toast.error("Choose your nationality from the list.");
    if (!form.availability) return void toast.error("Say when you are available.");

    const rows = career.filter((row) => row.club.trim() !== "");
    const bad = rows.findIndex((row) => row.from_year && row.to_year && !row.current && row.to_year < row.from_year);
    if (bad >= 0) return void toast.error(`Club ${bad + 1}: the end year is before the start year.`);

    const clean = (value: string) => (value.trim() === "" ? null : value.trim());
    run(() =>
      saveProfileAction({
        nationality: form.nationality,
        main_position: form.main_position,
        secondary_position: clean(form.secondary_position),
        preferred_foot: form.preferred_foot,
        height_cm: form.height_cm === "" ? null : Number(form.height_cm),
        availability: form.availability,
        playing_style: clean(form.playing_style),
        honours: clean(form.honours),
        representative_football: clean(form.representative_football),
        performance_notes: clean(form.performance_notes),
        nominated_grassroots_club: clean(form.nominated_grassroots_club),
        career_history: rows.map((row) => ({
          club: row.club.trim(),
          category: row.category || null,
          age_group: row.age_group || null,
          positions: row.positions?.length ? row.positions : null,
          from_year: row.from_year || null,
          current: Boolean(row.current),
          to_year: row.current ? null : row.to_year || null,
        })),
      }),
    );
  }

  return (
    <Panel title="Football profile" description="What our team reviews. Clubs see none of it until you are approved, and they never see your email, phone or address.">
      <form onSubmit={submit} className="grid gap-6">
        <section className="grid gap-4 sm:grid-cols-2" aria-label="Playing profile">
          <div className="grid gap-1.5">
            <Label htmlFor="nationality">Nationality</Label>
            <ComboboxField
              id="nationality"
              required
              placeholder="Search countries"
              emptyText="No country found."
              options={countries}
              value={form.nationality}
              onChange={choose("nationality")}
              leading={form.nationality ? <Flag country={form.nationality} /> : undefined}
              renderOption={(name) => (
                <span className="flex items-center gap-2">
                  <Flag country={name} />
                  {name}
                </span>
              )}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="availability">Available to join</Label>
            <SelectField id="availability" required options={AVAILABILITY} value={form.availability} onChange={choose("availability")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="main_position">Main position</Label>
            <ComboboxField id="main_position" required placeholder="Search positions" emptyText="No position found." options={POSITIONS} value={form.main_position} onChange={choose("main_position")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="secondary_position">Second position (optional)</Label>
            <ComboboxField id="secondary_position" clearable placeholder="None" emptyText="No position found." options={POSITIONS.filter((item) => item !== form.main_position)} value={form.secondary_position} onChange={choose("secondary_position")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="preferred_foot">Preferred foot</Label>
            <SelectField id="preferred_foot" required options={[{ value: "right", label: "Right" }, { value: "left", label: "Left" }, { value: "both", label: "Both" }]} value={form.preferred_foot} onChange={choose("preferred_foot")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="height_cm">Height (cm)</Label>
            <Input id="height_cm" type="number" inputMode="numeric" min={120} max={230} required value={form.height_cm} onChange={set("height_cm")} />
          </div>
          <div className="grid gap-1.5 sm:col-span-2">
            <Label htmlFor="playing_style">Playing style (optional)</Label>
            <Textarea id="playing_style" maxLength={500} rows={2} placeholder="For example: quick, strong in the air, comfortable on the ball" value={form.playing_style} onChange={set("playing_style")} />
          </div>
        </section>

        <fieldset className="grid gap-3">
          <legend className="text-sm font-semibold">Career history</legend>
          <p className="text-sm text-muted-foreground">Add every academy and club you have played for, newest first. If you played in different positions there, tick each one (up to {MAX_POSITIONS_PER_CLUB}).</p>

          {career.map((row, index) => (
            <div key={index} className="grid gap-3 rounded-xl border border-border p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium">Club {index + 1}</p>
                <Button type="button" variant="ghost" size="sm" aria-label={`Remove club ${index + 1}`} disabled={career.length === 1} onClick={() => setCareer((rows) => rows.filter((_, i) => i !== index))}>
                  <Trash2 data-icon="inline-start" aria-hidden /> Remove
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="grid gap-1.5 sm:col-span-3">
                  <Label htmlFor={`club-${index}`}>Club or academy</Label>
                  <Input id={`club-${index}`} maxLength={160} value={row.club} onChange={(e) => setRow(index, { club: e.target.value })} />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor={`category-${index}`}>Level (optional)</Label>
                  <SelectField id={`category-${index}`} clearLabel="Not stated" placeholder="Choose" options={CATEGORIES.map((item) => ({ value: item, label: item }))} value={row.category ?? ""} onChange={(value) => setRow(index, { category: value })} />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor={`age-${index}`}>Age group (optional)</Label>
                  <SelectField id={`age-${index}`} clearLabel="Not stated" placeholder="Choose" options={AGE_GROUPS.map((item) => ({ value: item, label: item }))} value={row.age_group ?? ""} onChange={(value) => setRow(index, { age_group: value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="grid gap-1.5">
                    <Label htmlFor={`from-${index}`}>From</Label>
                    <Input id={`from-${index}`} type="number" inputMode="numeric" min={1990} max={thisYear} placeholder="Year" value={row.from_year ?? ""} onChange={(e) => setRow(index, { from_year: e.target.value ? Number(e.target.value) : null })} />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor={`to-${index}`}>To</Label>
                    <Input id={`to-${index}`} type="number" inputMode="numeric" min={row.from_year ?? 1990} max={thisYear} placeholder={row.current ? "Present" : "Year"} disabled={Boolean(row.current)} value={row.current ? "" : (row.to_year ?? "")} onChange={(e) => setRow(index, { to_year: e.target.value ? Number(e.target.value) : null })} />
                  </div>
                </div>
              </div>

              <label className="flex w-fit items-center gap-2 text-sm">
                <input type="checkbox" className="size-4 accent-primary" checked={Boolean(row.current)} onChange={(e) => setRow(index, { current: e.target.checked, to_year: e.target.checked ? null : row.to_year })} />
                I still play here
              </label>

              <div className="grid gap-1.5">
                <span className="text-sm font-medium">Positions you played here (optional)</span>
                <div className="flex flex-wrap gap-2" role="group" aria-label={`Positions at club ${index + 1}`}>
                  {POSITIONS.map((position) => {
                    const picked = row.positions?.includes(position) ?? false;
                    const full = !picked && (row.positions?.length ?? 0) >= MAX_POSITIONS_PER_CLUB;
                    return (
                      <button
                        key={position}
                        type="button"
                        aria-pressed={picked}
                        disabled={full}
                        onClick={() => setRow(index, { positions: picked ? (row.positions ?? []).filter((item) => item !== position) : [...(row.positions ?? []), position] })}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40 ${picked ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-muted"}`}
                      >
                        {position}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}

          {career.length < 20 ? (
            <Button type="button" variant="outline" size="sm" className="w-fit" onClick={() => setCareer((rows) => [...rows, { club: "" }])}>
              <Plus data-icon="inline-start" aria-hidden /> Add another club
            </Button>
          ) : null}
        </fieldset>

        <section className="grid gap-4 sm:grid-cols-2" aria-label="More about you">
          <div className="grid gap-1.5">
            <Label htmlFor="honours">Honours (optional)</Label>
            <Textarea id="honours" rows={2} maxLength={2000} placeholder="Trophies, awards, player of the season" value={form.honours} onChange={set("honours")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="representative_football">Representative football (optional)</Label>
            <Textarea id="representative_football" rows={2} maxLength={2000} placeholder="County, regional or international caps" value={form.representative_football} onChange={set("representative_football")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="performance_notes">Performance data (optional)</Label>
            <Textarea id="performance_notes" rows={2} maxLength={2000} placeholder="Appearances, goals, assists, minutes" value={form.performance_notes} onChange={set("performance_notes")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="nominated_grassroots_club">Grassroots club you would like to support (optional)</Label>
            <Input id="nominated_grassroots_club" maxLength={160} value={form.nominated_grassroots_club} onChange={set("nominated_grassroots_club")} />
          </div>
        </section>

        <Button type="submit" className="w-fit" disabled={pending}>{pending ? "Saving…" : "Save and continue"}</Button>
      </form>
    </Panel>
  );
}

function ClubStep({ registration }: { registration: RegistrationView }) {
  const { run, pending } = useRun();
  const saved = registration.releasing_club;
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<DirectoryClub[]>([]);
  const [club, setClub] = useState<{ code: string; name: string } | null>(null);
  const [manual, setManual] = useState(Boolean(saved.name && !saved.club_id));
  const [name, setName] = useState(saved.club_id ? "" : (saved.name ?? ""));
  const [inUk, setInUk] = useState<"yes" | "no" | "">(saved.in_uk === null || saved.club_id ? "" : saved.in_uk ? "yes" : "no");
  const [releaseDate, setReleaseDate] = useState(saved.release_date ?? "");

  useEffect(() => {
    if (query.trim().length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void fetch(`/api/clubs/search?q=${encodeURIComponent(query.trim())}`, { signal: controller.signal })
        .then((response) => (response.ok ? response.json() : { clubs: [] }))
        .then((body: { clubs?: DirectoryClub[] }) => setResults(body.clubs ?? []))
        .catch(() => undefined);
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function submit(event: FormEvent) {
    event.preventDefault();
    run(() =>
      saveClubAction(
        manual
          ? { club_name: name.trim(), in_uk: inUk === "yes", release_date: releaseDate }
          : { club_code: club?.code ?? "", release_date: releaseDate },
      ),
    );
  }

  const ready = releaseDate !== "" && (manual ? name.trim() !== "" && inUk !== "" : club !== null);

  return (
    <Panel title="Releasing club" description="The club that released you. It decides which fee applies, and we work that out for you.">
      <form onSubmit={submit} className="grid gap-5">
        {saved.name && !club && !manual ? (
          <p className="text-sm text-muted-foreground">Saved: <span className="font-semibold text-foreground">{saved.name}</span>{saved.country ? ` (${saved.country})` : ""}. Search again to change it.</p>
        ) : null}

        {!manual ? (
          <div className="grid gap-2">
            <Label htmlFor="club-search">Find your club</Label>
            <Input id="club-search" autoComplete="off" placeholder="Start typing the club name" value={club ? club.name : query} onChange={(e) => { setClub(null); setQuery(e.target.value); }} />
            {!club && query.trim().length >= 2 && results.length > 0 ? (
              <ul className="max-h-56 overflow-auto rounded-lg border" role="listbox" aria-label="Clubs found">
                {results.map((result) => (
                  <li key={result.code}>
                    <button type="button" role="option" aria-selected={false} className="flex w-full flex-col px-3 py-2 text-left text-sm hover:bg-muted" onClick={() => setClub({ code: result.code, name: result.name })}>
                      <span className="font-medium">{result.name}</span>
                      <span className="text-xs text-muted-foreground">{result.league} · {result.country}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <button type="button" className="w-fit text-sm font-semibold text-primary hover:underline" onClick={() => setManual(true)}>My club is not in the list</button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5 sm:col-span-2">
              <Label htmlFor="club-name">Club name</Label>
              <Input id="club-name" maxLength={160} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="club-uk">Is the club in the UK?</Label>
              <SelectField id="club-uk" options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No, it is abroad" }]} value={inUk} onChange={(value) => setInUk(value as "yes" | "no" | "")} />
            </div>
            <button type="button" className="w-fit self-end text-sm font-semibold text-primary hover:underline" onClick={() => setManual(false)}>Search the list instead</button>
          </div>
        )}

        <div className="grid max-w-xs gap-1.5">
          <Label htmlFor="release-date">Date you were released</Label>
          <DateField id="release-date" placeholder="Select date" startMonth={new Date(new Date().getFullYear() - 5, 0)} endMonth={new Date()} disabled={{ after: new Date() }} value={releaseDate} onChange={setReleaseDate} />
        </div>

        {registration.fee ? (
          <p className="rounded-lg bg-muted px-3 py-2 text-sm">Your fee: <span className="font-semibold">{registration.fee.amount}</span>. {registration.fee.reason_label}.</p>
        ) : null}

        <Button type="submit" className="w-fit" disabled={pending || !ready}>{pending ? "Saving…" : "Save and continue"}</Button>
      </form>
    </Panel>
  );
}

function LinkStep({ done, title, body, href, cta }: { done: boolean; title: string; body: string; href: string; cta: string }) {
  return (
    <Panel title={title} action={<Badge variant={done ? "success" : "warning"}>{done ? "Done" : "To do"}</Badge>}>
      <p className="max-w-2xl text-sm text-muted-foreground">{body}</p>
      <Button asChild className="mt-4 w-fit">
        <Link href={href as never}>{cta}</Link>
      </Button>
    </Panel>
  );
}

function PayStep({ registration }: { registration: RegistrationView }) {
  const { run, pending } = useRun();
  const ready = registration.status === "awaiting_payment" && registration.fee !== null;
  const missing = (Object.keys(STEP_LABEL) as StepKey[]).filter((key) => key !== "payment" && registration.steps[key].applies && !registration.steps[key].done);

  return (
    <Panel title="Review and pay" description="You pay when you submit. If your registration is not approved, you get the whole fee back.">
      {registration.fee ? (
        <dl className="grid max-w-md gap-2 text-sm">
          <div className="flex justify-between"><dt className="text-muted-foreground">Annual Player Registration Admin Fee</dt><dd className="font-semibold">{registration.fee.amount}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Why this amount</dt><dd className="text-right">{registration.fee.reason_label}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Valid for</dt><dd>12 months from approval</dd></div>
        </dl>
      ) : (
        <p className="text-sm text-muted-foreground">Choose your releasing club first so we can work out your fee.</p>
      )}

      {missing.length > 0 ? (
        <p className="mt-4 text-sm text-amber-700">Still to do: {missing.map((key) => STEP_LABEL[key].toLowerCase()).join(", ")}.</p>
      ) : null}

      <Button className="mt-5 w-fit" disabled={!ready || pending} onClick={() => run(() => payAction())}>
        {!ready ? <Lock data-icon="inline-start" aria-hidden /> : null}
        {pending ? "Taking payment…" : registration.fee ? `Pay ${registration.fee.amount} and submit` : "Pay and submit"}
      </Button>
      <p className="mt-2 text-xs text-muted-foreground">Payments are taken securely. Card payments by Stripe are coming soon; until then this uses a test payment.</p>
    </Panel>
  );
}

function ResubmitPanel({ registration }: { registration: RegistrationView }) {
  const { run, pending } = useRun();
  const stepsLeft = (Object.keys(STEP_LABEL) as StepKey[]).some((key) => key !== "payment" && registration.steps[key].applies && !registration.steps[key].done);

  return (
    <Panel title="Send it back" description="Fix the points above using the steps. You do not pay again.">
      <Button className="w-fit" disabled={stepsLeft || pending} onClick={() => run(() => resubmitAction())}>{pending ? "Sending…" : "Send back for review"}</Button>
    </Panel>
  );
}

function SummaryPanel({ registration }: { registration: RegistrationView }) {
  return (
    <Panel title="Your registration">
      <dl className="grid gap-2 text-sm sm:max-w-lg">
        <div className="flex justify-between"><dt className="text-muted-foreground">Releasing club</dt><dd>{registration.releasing_club.name ?? "-"}</dd></div>
        <div className="flex justify-between"><dt className="text-muted-foreground">Fee paid</dt><dd>{registration.fee?.amount ?? "-"}</dd></div>
        <div className="flex justify-between"><dt className="text-muted-foreground">Submitted</dt><dd>{registration.submitted_at ? new Date(registration.submitted_at).toLocaleDateString("en-GB") : "-"}</dd></div>
        {registration.expires_at ? <div className="flex justify-between"><dt className="text-muted-foreground">Valid until</dt><dd>{new Date(registration.expires_at).toLocaleDateString("en-GB")}</dd></div> : null}
      </dl>
    </Panel>
  );
}

function JobPlusCard({ registration }: { registration: RegistrationView }) {
  const { run, pending } = useRun();
  const [changing, setChanging] = useState(false);
  const answer = registration.job_plus_interest;

  // Once answered, the card shrinks to one line; "Change" brings the two choices back.
  if (answer !== null && !changing) {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-border bg-card px-4 py-3 text-sm">
        <span className="font-medium">Job+</span>
        <span className="text-muted-foreground">
          {answer ? "You are interested. We will contact you when Job+ opens for players." : "You skipped Job+ for now."}
        </span>
        <button type="button" className="ml-auto font-medium text-primary hover:underline" onClick={() => setChanging(true)}>
          Change
        </button>
      </div>
    );
  }

  const choose = (interested: boolean) => run(() => jobPlusAction(interested), () => setChanging(false));

  return (
    <Panel title="Explore your next career" description="Job+ is our separate service that helps players find work beyond football. It is optional.">
      <p className="max-w-2xl text-sm text-muted-foreground">
        Choosing &ldquo;Tell me more&rdquo; only records that you are interested, so we can contact you when Job+ opens for players. Nothing is shared with
        employers, nothing is charged, and your football registration is not affected either way.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button size="sm" variant={answer === true ? "default" : "outline"} disabled={pending} onClick={() => choose(true)}>Tell me more</Button>
        <Button size="sm" variant={answer === false ? "default" : "outline"} disabled={pending} onClick={() => choose(false)}>Not now</Button>
        {answer !== null ? (
          <Button size="sm" variant="ghost" disabled={pending} onClick={() => setChanging(false)}>Cancel</Button>
        ) : null}
      </div>
    </Panel>
  );
}
