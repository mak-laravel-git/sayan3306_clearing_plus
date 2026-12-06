import { Flag } from "@/components/forms/flag";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { availabilityLabel } from "@/lib/football-options";
import type { RegistrationView } from "@/lib/registration/api";

const FOOT = { left: "Left", right: "Right", both: "Both" } as const;

/** The football facts a club sees, read-only here; edited in the registration. */
export function FootballSummary({ registration }: { registration: RegistrationView }) {
  const profile = registration.profile;
  const rows: [string, string | null | undefined][] = [
    ["Nationality", profile?.nationality],
    ["Main position", profile?.main_position],
    ["Second position", profile?.secondary_position],
    ["Preferred foot", profile?.preferred_foot ? FOOT[profile.preferred_foot] : null],
    ["Height", profile?.height_cm ? `${profile.height_cm} cm` : null],
    ["Available to join", profile?.availability ? availabilityLabel(profile.availability) : null],
    ["Releasing club", registration.releasing_club.name],
    ["Country", registration.releasing_club.country],
  ];
  const filled = rows.some(([, value]) => value);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-base font-semibold">Football details</h3>
        {registration.editable ? (
          <Link href="/player/registration" className="text-sm font-medium text-primary hover:underline">
            {filled ? "Edit" : "Add"}
          </Link>
        ) : null}
      </div>
      {filled ? (
        <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 flex items-center gap-2 text-sm font-medium">
                {label === "Nationality" && value ? <Flag country={value} /> : null}
                {value || "Not added"}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">Nothing added yet. Your positions and releasing club are part of the registration.</p>
      )}
    </section>
  );
}
