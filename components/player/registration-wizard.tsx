"use client";

import { CareerHistoryEditor } from "@/components/player/career-history-editor";
import { RegistrationPhotoStep } from "@/components/player/registration-photo-step";
import { AlertTriangle, BadgeCheck, Building2, CalendarCheck, Check, Clock, CreditCard, Lock, Send } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { abandonPaymentAction, jobPlusAction, payAction, renewAction, resubmitAction, saveClubAction, saveProfileAction, withdrawAction } from "@/app/(player)/player/registration/actions";
import { formatDate } from "@/components/portal-ui/format";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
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
import { AVAILABILITY, POSITIONS, countryNames } from "@/lib/football-options";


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

      <CheckoutReturn registration={registration} />
      <StatusBanner registration={registration} />
      <RenewPanel registration={registration} />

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
            <LinkStep done={registration.steps.documents.done} title="Documents" body="Upload your photo ID (PDF, JPG, PNG or HEIC, up to 10 MB). That is the only document you have to add. You can also add release evidence (up to three files) and proof of your academy history. Everything stays private and is checked before it counts." href="/player/documents" cta="Open my documents" />
          ) : null}
          {selected === "photo" ? <RegistrationPhotoStep registration={registration} /> : null}
          {selected === "guardian" ? (
            <GuardianStep registration={registration} />
          ) : null}
          {selected === "payment" ? <PayStep registration={registration} /> : null}
        </>
      ) : null}

      {registration.status === "changes_requested" ? <ResubmitPanel registration={registration} /> : null}

      {registration.status === "submitted" || registration.status === "approved" || registration.status === "changes_requested" ? (
        <SummaryPanel registration={registration} />
      ) : null}

      <WithdrawPanel registration={registration} />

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
    text = "We check your documents and profile. You will get an email as soon as there is a decision. Your fee is refunded in full if it is not approved.";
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
      ? `Your registration is valid until ${registration.expires_at ? formatDate(registration.expires_at) : "next year"}.`
      : "Your profile goes live as soon as a guardian gives consent.";
  } else if (status === "rejected") {
    tone = "border-red-200 bg-red-50 text-red-900";
    icon = <AlertTriangle className="size-4" aria-hidden />;
    title = "Your registration was not approved";
    text = `${registration.decision_reason ?? ""} ${registration.payment?.status === "refunded" ? "Your fee has been refunded in full." : registration.payment?.refund_status === "failed" ? "We are sorting out your refund and will email you." : ""}`.trim();
  } else if (status === "expired") {
    title = "Your registration has expired";
    text = "We will send you an invitation to renew.";
  } else {
    return null;
  }

  return (
    <div role="status" className={`flex items-start gap-4 rounded-2xl border p-5 ${tone}`}>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/70 ring-1 ring-black/5">{icon}</span>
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
    grassroots_country: saved?.grassroots_country ?? "",
    grassroots_town_city: saved?.grassroots_town_city ?? "",
    grassroots_postcode: saved?.grassroots_postcode ?? "",
    grassroots_contact_name: saved?.grassroots_contact_name ?? "",
    grassroots_contact_email: saved?.grassroots_contact_email ?? "",
  });
  const [career, setCareer] = useState<CareerEntry[]>(saved?.career_history?.length ? saved.career_history : [{ club: "" }]);
  const set = (key: keyof typeof form) => (event: { target: { value: string } }) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const choose = (key: keyof typeof form) => (value: string) => setForm((current) => ({ ...current, [key]: value }));

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!form.main_position) return void toast.error("Choose your main position from the list.");
    if (!form.nationality) return void toast.error("Choose your nationality from the list.");
    if (!form.availability) return void toast.error("Say when you are available.");

    if (form.nominated_grassroots_club.trim() !== "" && (form.grassroots_country === "" || form.grassroots_town_city.trim() === "")) {
      return void toast.error("For your grassroots club, add the country and the town or city.");
    }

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
        grassroots_country: clean(form.grassroots_country),
        grassroots_town_city: clean(form.grassroots_town_city),
        grassroots_postcode: clean(form.grassroots_postcode),
        grassroots_contact_name: clean(form.grassroots_contact_name),
        grassroots_contact_email: clean(form.grassroots_contact_email),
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

        <CareerHistoryEditor career={career} onChange={setCareer} />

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
        </section>

        <section className="grid gap-4 rounded-xl border p-4 sm:grid-cols-2" aria-label="Grassroots club">
          <div className="sm:col-span-2">
            <h3 className="text-sm font-semibold">Grassroots club you would like to support (optional)</h3>
            <p className="text-sm text-muted-foreground">A share of the fees goes to the grassroots club that helped you. Tell us enough for our team to find it. We never contact the club without checking first.</p>
          </div>
          <div className="grid gap-1.5 sm:col-span-2">
            <Label htmlFor="nominated_grassroots_club">Club name</Label>
            <Input id="nominated_grassroots_club" maxLength={160} value={form.nominated_grassroots_club} onChange={set("nominated_grassroots_club")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="grassroots_country">Country</Label>
            <ComboboxField id="grassroots_country" clearable placeholder="Search countries" emptyText="No country found." options={countries} value={form.grassroots_country} onChange={choose("grassroots_country")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="grassroots_town_city">Town or city</Label>
            <Input id="grassroots_town_city" maxLength={120} value={form.grassroots_town_city} onChange={set("grassroots_town_city")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="grassroots_postcode">Postcode (optional)</Label>
            <Input id="grassroots_postcode" maxLength={20} value={form.grassroots_postcode} onChange={set("grassroots_postcode")} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="grassroots_contact_name">Contact name (optional)</Label>
            <Input id="grassroots_contact_name" maxLength={120} value={form.grassroots_contact_name} onChange={set("grassroots_contact_name")} />
          </div>
          <div className="grid gap-1.5 sm:col-span-2">
            <Label htmlFor="grassroots_contact_email">Contact email (optional)</Label>
            <Input id="grassroots_contact_email" type="email" maxLength={190} value={form.grassroots_contact_email} onChange={set("grassroots_contact_email")} />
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
  const [method, setMethod] = useState(saved.release_method ?? "");
  const [toldBy, setToldBy] = useState(saved.told_by ?? "");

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
    const how = { release_method: method, release_told_by: toldBy.trim() === "" ? null : toldBy.trim() };
    run(() =>
      saveClubAction(
        manual
          ? { club_name: name.trim(), in_uk: inUk === "yes", release_date: releaseDate, ...how }
          : { club_code: club?.code ?? "", release_date: releaseDate, ...how },
      ),
    );
  }

  const ready = releaseDate !== "" && method !== "" && (manual ? name.trim() !== "" && inUk !== "" : club !== null);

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

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="release-method">How did the club tell you that you were released?</Label>
            <SelectField id="release-method" required options={registration.release_methods} value={method} onChange={setMethod} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="release-told-by">Who told you? (optional)</Label>
            <Input id="release-told-by" maxLength={160} placeholder="For example: the academy manager" value={toldBy} onChange={(e) => setToldBy(e.target.value)} />
          </div>
        </div>

        {method === "no_official_notification" || saved.no_proof ? (
          <p role="note" className="rounded-lg border border-secondary/15 bg-secondary/5 px-3 py-2 text-sm text-secondary">
            That is fine. Many players are released without anything in writing. Our team will check the release with the club, and you can still register.
          </p>
        ) : null}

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
  const continuing = registration.payment?.status === "pending" && registration.payment.awaiting_confirmation;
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
        {pending ? "Opening the payment page…" : continuing ? "Continue to payment" : registration.fee ? `Pay ${registration.fee.amount} and submit` : "Pay and submit"}
      </Button>
      <p className="mt-2 text-xs text-muted-foreground">You pay on Stripe&apos;s secure page, so your card details never reach us. Nothing is saved and nothing is ever charged again on its own.{registration.is_minor ? " Your guardian can also pay this from their own account." : ""}</p>
    </Panel>
  );
}

/** Back from Stripe: wait for the signed confirmation (it can arrive after the page does), or say the payment was cancelled. */
function CheckoutReturn({ registration }: { registration: RegistrationView }) {
  const router = useRouter();
  const returned = useSearchParams().get("checkout");
  const waiting = returned === "success" && (registration.status === "awaiting_payment" || registration.payment?.status === "pending");
  const [tries, setTries] = useState(0);

  // Coming back from Stripe without paying: close the open payment page so history says "Cancelled", not "Failed".
  const abandoned = useRef(false);
  useEffect(() => {
    if (returned !== "cancelled" || abandoned.current) return;
    abandoned.current = true;
    void abandonPaymentAction().then(() => router.refresh());
  }, [returned, router]);

  useEffect(() => {
    if (!waiting || tries >= 20) return;
    const timer = setTimeout(() => {
      setTries((count) => count + 1);
      router.refresh();
    }, 3000);
    return () => clearTimeout(timer);
  }, [waiting, tries, router]);

  if (returned === "cancelled" && registration.status === "awaiting_payment") {
    return (
      <div role="status" className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
        <p className="font-semibold">Payment cancelled</p>
        <p>Nothing was charged. You can pay whenever you are ready.</p>
      </div>
    );
  }

  if (registration.payment?.status === "failed" && registration.status === "awaiting_payment") {
    return (
      <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-900">
        <p className="font-semibold">The payment did not go through</p>
        <p>{registration.payment.failure_reason ?? "Please try again."} Nothing was charged.</p>
      </div>
    );
  }

  if (!waiting) return null;

  return (
    <div role="status" className="flex items-start gap-4 rounded-2xl border border-secondary/15 bg-secondary/5 p-5 text-secondary">
      <Clock className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div className="text-sm">
        <p className="font-semibold">Confirming your payment…</p>
        <p>{tries >= 20 ? "This is taking longer than usual. You do not need to pay again: we will email you as soon as Stripe confirms it, and this page will update." : "Stripe is confirming it with your bank. This page updates by itself."}</p>
      </div>
    </div>
  );
}

/** Renewal is always a choice: the invitation and this button, never a charge on its own. */
function RenewPanel({ registration }: { registration: RegistrationView }) {
  const { run, pending } = useRun();
  const [profileOk, setProfileOk] = useState(false);
  const [noContract, setNoContract] = useState(false);
  const [changed, setChanged] = useState(false);

  if (!registration.renewal.can_renew) return null;

  return (
    <Panel
      title={registration.status === "expired" ? "Renew your registration" : "Your registration ends soon"}
      description="Renew for another twelve months. Renewal is never automatic: nothing is charged unless you press the button."
    >
      <div className="mb-4 grid max-w-2xl gap-3 text-sm">
        <label className="flex items-start gap-2">
          <Checkbox className="mt-0.5" checked={profileOk} onCheckedChange={(checked) => setProfileOk(checked === true)} />
          <span>My profile and documents are still correct.</span>
        </label>
        <label className="flex items-start gap-2">
          <Checkbox className="mt-0.5" checked={noContract} onCheckedChange={(checked) => setNoContract(checked === true)} />
          <span>I do not currently have a professional contract with a club.</span>
        </label>
        <label className="flex items-start gap-2">
          <Checkbox className="mt-0.5" checked={changed} onCheckedChange={(checked) => setChanged(checked === true)} />
          <span>Some of my key details have changed. Our team will check them again before the renewal is confirmed.</span>
        </label>
      </div>
      <Button className="w-fit" disabled={pending || !profileOk || !noContract} onClick={() => run(() => renewAction({ confirm_details: profileOk, confirm_no_contract: noContract, details_changed: changed }))}>
        {pending ? "Opening the payment page…" : registration.fee ? `Renew for ${registration.fee.amount}` : "Renew now"}
      </Button>
    </Panel>
  );
}

/** Guardian step: four stages, because "invitation sent" and "consent given" are different things. */
function GuardianStep({ registration }: { registration: RegistrationView }) {
  const guardian = registration.steps.guardian;
  const stages = [
    { label: "Invitation sent", done: guardian.invited },
    { label: "Guardian accepted", done: guardian.accepted },
    { label: "Identity checked", done: guardian.verified },
    { label: "Consent given", done: guardian.consent_given },
  ];
  const current = stages.findIndex((stage) => !stage.done);

  return (
    <Panel title="Guardian" action={<Badge variant={guardian.consent_given ? "success" : guardian.invited ? "warning" : "outline"}>{guardian.consent_given ? "Consent given" : guardian.invited ? "Waiting for guardian consent" : "To do"}</Badge>}>
      <p className="max-w-2xl text-sm text-muted-foreground">
        Because you are under 18, a parent or guardian has to be invited. Sending the invitation lets you pay and submit, but your registration cannot be approved until they have given consent. The invitation link works for 48 hours, and you can resend or cancel it at any time.
      </p>
      <ol className="mt-4 grid gap-2 sm:grid-cols-4" aria-label="Guardian progress">
        {stages.map((stage, index) => (
          <li key={stage.label} className={`rounded-lg border px-3 py-2 text-sm ${stage.done ? "border-primary bg-primary/10 font-semibold" : index === current ? "border-primary/50" : "text-muted-foreground"}`}>
            <span className="mr-1.5 inline-flex size-5 items-center justify-center rounded-full border text-xs">{stage.done ? <Check className="size-3" aria-hidden /> : index + 1}</span>
            {stage.label}
          </li>
        ))}
      </ol>
      <Button asChild className="mt-4 w-fit">
        <Link href={"/player/guardians" as never}>{guardian.invited ? "Manage my guardian" : "Invite a guardian"}</Link>
      </Button>
    </Panel>
  );
}

/** Within 30 days of paying and before a decision: withdraw and get everything back. */
function WithdrawPanel({ registration }: { registration: RegistrationView }) {
  const { run, pending } = useRun();
  const [confirming, setConfirming] = useState(false);

  if (!registration.can_withdraw) return null;

  return (
    <Panel title="Change your mind?" description={`Until we approve your registration, and within ${registration.refund_window_days} days of paying, you can withdraw and get your whole fee back.`}>
      {confirming ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm">Withdraw and refund the fee?</span>
          <Button size="sm" variant="destructive" disabled={pending} onClick={() => run(() => withdrawAction())}>{pending ? "Withdrawing…" : "Yes, withdraw"}</Button>
          <Button size="sm" variant="ghost" disabled={pending} onClick={() => setConfirming(false)}>Keep my registration</Button>
        </div>
      ) : (
        <Button variant="outline" className="w-fit" onClick={() => setConfirming(true)}>Withdraw and get a refund</Button>
      )}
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
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Building2, label: "Releasing club", value: registration.releasing_club.name ?? "-" },
          { icon: CreditCard, label: registration.payment?.paid_by ? `Fee paid by ${registration.payment.paid_by}` : "Fee paid", value: registration.fee?.amount ?? "-" },
          { icon: Send, label: "Submitted", value: registration.submitted_at ? formatDate(registration.submitted_at) : "-" },
          ...(registration.expires_at ? [{ icon: CalendarCheck, label: "Valid until", value: formatDate(registration.expires_at) }] : []),
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl bg-muted/40 p-4 ring-1 ring-border">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" aria-hidden /></span>
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="truncate text-base font-semibold">{value}</dd>
            </div>
          </div>
        ))}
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
          {answer ? "You are interested. We will be in touch about Job+." : "You skipped Job+ for now."}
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
        Choosing &ldquo;Tell me more&rdquo; only records that you are interested, so we can tell you more about Job+. Nothing is shared with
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
