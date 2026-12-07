"use client";

import { ChevronLeft, ChevronRight, Clock } from "lucide-react";

import { ActivityTimeline } from "@/components/admin/audit/activity-timeline";
import { MyActivityChart } from "@/components/admin/audit/my-activity-chart";
import { TransitionLink as Link } from "@/components/transitions/transition-link";
import { Button } from "@/components/ui/button";
import type { AuditListResult } from "@/lib/admin/audit-types";
import type { ProfileActivityStats } from "@/lib/admin/stats-types";
import { cn } from "cn";

const FILTERS = [
  { value: "", label: "All" },
  { value: "auth", label: "Sign-in" },
  { value: "security", label: "Security" },
  { value: "account", label: "Account" },
  { value: "users", label: "Profile changes" },
] as const;

function hrefFor(category: string, page = 1) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));
  return params.size ? `/account/activity?${params}` : "/account/activity";
}

export function MyActivity({
  result,
  stats,
  category,
  retentionNote,
}: {
  result: AuditListResult;
  stats: ProfileActivityStats | null;
  category: string;
  retentionNote: string;
}) {
  const { activities, meta } = result;

  return (
    <div className="flex flex-col gap-5">
      <MyActivityChart initial={stats} />

      <nav aria-label="Activity filter" className="flex flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <Link
            key={filter.value}
            href={hrefFor(filter.value)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              filter.value === category
                ? "border-foreground/20 bg-foreground text-background"
                : "border-border/70 text-muted-foreground hover:text-foreground",
            )}
          >
            {filter.label}
          </Link>
        ))}
      </nav>

      <ActivityTimeline
        entries={activities}
        showActor
        emptyTitle={category ? "Nothing in this category" : "No activity yet"}
        emptyText="Sign-ins, password and two-factor changes, and edits to your account appear here."
      />

      {meta.total > 0 ? <ActivityPager meta={meta} category={category} /> : null}

      <div className="flex items-start gap-2.5 rounded-lg bg-muted/40 px-3 py-2.5 text-xs leading-5 text-muted-foreground">
        <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        <p>{retentionNote}</p>
      </div>
    </div>
  );
}

/** The page numbers to show: first, last and a window around the current page, with gaps as null. */
function pageWindow(current: number, last: number): (number | null)[] {
  const wanted = new Set([1, last, current - 1, current, current + 1].filter((n) => n >= 1 && n <= last));
  const sorted = [...wanted].sort((a, b) => a - b);
  const out: (number | null)[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push(null);
    out.push(n);
  });
  return out;
}

function ActivityPager({ meta, category }: { meta: AuditListResult["meta"]; category: string }) {
  const from = (meta.current_page - 1) * meta.per_page + 1;
  const to = Math.min(meta.current_page * meta.per_page, meta.total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-sm text-muted-foreground">
      <p>
        Showing <span className="font-medium text-foreground tabular-nums">{from}–{to}</span> of{" "}
        <span className="font-medium text-foreground tabular-nums">{meta.total}</span> entries
      </p>
      {meta.last_page > 1 ? (
        <nav aria-label="Activity pages" className="flex items-center gap-1">
          <Button variant="outline" size="icon-sm" asChild aria-label="Newer entries">
            <Link href={hrefFor(category, Math.max(1, meta.current_page - 1))} aria-disabled={meta.current_page === 1}>
              <ChevronLeft className="size-4" aria-hidden />
            </Link>
          </Button>
          {pageWindow(meta.current_page, meta.last_page).map((n, i) =>
            n === null ? (
              <span key={`gap-${i}`} className="px-1" aria-hidden>
                …
              </span>
            ) : (
              <Button key={n} variant={n === meta.current_page ? "default" : "ghost"} size="icon-sm" asChild>
                <Link href={hrefFor(category, n)} aria-current={n === meta.current_page ? "page" : undefined}>
                  {n}
                </Link>
              </Button>
            ),
          )}
          <Button variant="outline" size="icon-sm" asChild aria-label="Older entries">
            <Link href={hrefFor(category, Math.min(meta.last_page, meta.current_page + 1))} aria-disabled={meta.current_page === meta.last_page}>
              <ChevronRight className="size-4" aria-hidden />
            </Link>
          </Button>
        </nav>
      ) : null}
    </div>
  );
}
