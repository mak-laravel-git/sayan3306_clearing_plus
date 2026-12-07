import { ArrowRight, CheckCircle2, Circle } from "lucide-react";

import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Button } from "@/components/ui/button";

export type ChecklistItem = {
  id: string;
  label: string;
  hint: string;
  done: boolean;
  href?: string;
  action?: string;
};

/** What is done and what is left on the account, with the way to do each. The count is the progress. */
export function AccountChecklist({ items }: { items: ChecklistItem[] }) {
  const done = items.filter((item) => item.done).length;
  const percent = Math.round((done / items.length) * 100);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-semibold">Account checklist</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {done === items.length ? "Everything is in place." : `${items.length - done} ${items.length - done === 1 ? "thing" : "things"} left to finish.`}
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl leading-none font-semibold">{percent}%</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {done} of {items.length}
          </p>
        </div>
      </div>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Account progress">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
      </div>

      <ul className="mt-5 divide-y divide-border">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            {item.done ? <CheckCircle2 className="size-5 shrink-0 text-emerald-600" aria-label="Done" /> : <Circle className="size-5 shrink-0 text-muted-foreground/60" aria-label="Not done" />}
            <div className="min-w-0 flex-1">
              <p className={item.done ? "text-sm font-medium" : "text-sm font-semibold"}>{item.label}</p>
              <p className="text-xs leading-5 text-muted-foreground">{item.hint}</p>
            </div>
            {!item.done && item.href ? (
              <Button asChild size="sm" variant="outline" className="shrink-0">
                <Link href={item.href}>
                  {item.action ?? "Open"} <ArrowRight data-icon="inline-end" aria-hidden />
                </Link>
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
