"use client";

import { Check, ChevronDown, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { SelectField } from "@/components/forms/select-field";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { AGE_GROUPS, CATEGORIES, MAX_POSITIONS_PER_CLUB, POSITIONS } from "@/lib/football-options";
import type { CareerEntry } from "@/lib/registration/api";
import { cn } from "cn";

const MAX_CLUBS = 20;

/** "2015 to 2018", "2019 to present", or whatever is known so far. */
function years(entry: CareerEntry): string {
  if (!entry.from_year && !entry.to_year && !entry.current) return "";
  const from = entry.from_year ?? "?";
  const to = entry.current ? "present" : (entry.to_year ?? "?");
  return `${from} to ${to}`;
}

function details(entry: CareerEntry): string {
  return [entry.category, entry.age_group, years(entry)].filter(Boolean).join(" · ");
}

/**
 * The clubs a player has been at. Each one is a single line until it is opened, so five clubs stay a short
 * list instead of five long forms; only the club being edited is open.
 */
export function CareerHistoryEditor({ career, onChange }: { career: CareerEntry[]; onChange: (rows: CareerEntry[]) => void }) {
  const [open, setOpen] = useState<number | null>(() => {
    const blank = career.findIndex((row) => row.club.trim() === "");
    return blank >= 0 ? blank : null;
  });

  const setRow = (index: number, patch: Partial<CareerEntry>) => onChange(career.map((row, i) => (i === index ? { ...row, ...patch } : row)));

  function add() {
    onChange([...career, { club: "" }]);
    setOpen(career.length);
  }

  function remove(index: number) {
    const rows = career.filter((_, i) => i !== index);
    onChange(rows.length ? rows : [{ club: "" }]);
    setOpen(rows.length ? null : 0);
  }

  return (
    <fieldset className="grid gap-3">
      <legend className="text-sm font-semibold">Career history</legend>
      <p className="text-sm text-muted-foreground">Add every academy and club you have played for, newest first. Open a club to change it.</p>

      <ul className="grid gap-2">
        {career.map((row, index) => {
          const isOpen = open === index;
          const summary = details(row);

          return (
            <li key={index} className={cn("rounded-xl border bg-card transition-colors", isOpen ? "border-primary/40 shadow-xs" : "border-border")}>
              <div className="flex items-center gap-2 p-2 pl-4">
                <button
                  type="button"
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-lg py-1.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">{index + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block truncate text-sm font-medium", row.club.trim() === "" && "text-muted-foreground")}>{row.club.trim() || "New club"}</span>
                    {summary ? <span className="block truncate text-xs text-muted-foreground">{summary}</span> : null}
                  </span>
                  {!isOpen && row.positions?.length ? (
                    <span className="hidden shrink-0 gap-1 sm:flex">
                      {row.positions.map((position) => (
                        <Badge key={position} variant="neutral">{position}</Badge>
                      ))}
                    </span>
                  ) : null}
                  <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")} aria-hidden />
                </button>
                <Button type="button" variant="ghost" size="icon" aria-label={`Remove club ${index + 1}`} disabled={career.length === 1 && row.club.trim() === ""} onClick={() => remove(index)}>
                  <Trash2 aria-hidden />
                </Button>
              </div>

              {isOpen ? (
                <div className="grid gap-4 border-t border-border p-4">
                  <div className="grid gap-1.5">
                    <Label htmlFor={`club-${index}`}>Club or academy</Label>
                    <Input id={`club-${index}`} maxLength={160} autoFocus={row.club === ""} value={row.club} onChange={(e) => setRow(index, { club: e.target.value })} />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <Label htmlFor={`category-${index}`}>Level (optional)</Label>
                      <SelectField id={`category-${index}`} clearLabel="Not stated" placeholder="Choose" options={CATEGORIES.map((item) => ({ value: item, label: item }))} value={row.category ?? ""} onChange={(value) => setRow(index, { category: value })} />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor={`age-${index}`}>Age group (optional)</Label>
                      <SelectField id={`age-${index}`} clearLabel="Not stated" placeholder="Choose" options={AGE_GROUPS.map((item) => ({ value: item, label: item }))} value={row.age_group ?? ""} onChange={(value) => setRow(index, { age_group: value })} />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor={`from-${index}`}>From (year)</Label>
                      <Input id={`from-${index}`} type="number" inputMode="numeric" min={1990} max={new Date().getFullYear()} placeholder="2015" value={row.from_year ?? ""} onChange={(e) => setRow(index, { from_year: e.target.value ? Number(e.target.value) : null })} />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor={`to-${index}`}>To (year)</Label>
                      <Input id={`to-${index}`} type="number" inputMode="numeric" min={row.from_year ?? 1990} max={new Date().getFullYear()} placeholder={row.current ? "Present" : "2018"} disabled={Boolean(row.current)} value={row.current ? "" : (row.to_year ?? "")} onChange={(e) => setRow(index, { to_year: e.target.value ? Number(e.target.value) : null })} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 rounded-lg bg-muted/50 px-3 py-2.5">
                    <div>
                      <Label htmlFor={`current-${index}`} className="text-sm font-medium">Currently at this club</Label>
                      <p className="text-xs text-muted-foreground">There is no end year while you are still there.</p>
                    </div>
                    <Switch id={`current-${index}`} checked={Boolean(row.current)} onCheckedChange={(checked) => setRow(index, { current: checked, to_year: checked ? null : row.to_year })} />
                  </div>

                  <div className="grid gap-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium">Positions played here (optional)</span>
                      <span className="text-xs text-muted-foreground">{row.positions?.length ?? 0} of {MAX_POSITIONS_PER_CLUB}</span>
                    </div>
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
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40",
                              picked ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-muted",
                            )}
                          >
                            {picked ? <Check className="size-3" aria-hidden /> : null}
                            {position}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button type="button" size="sm" variant="outline" onClick={() => setOpen(null)}>
                      <Pencil data-icon="inline-start" aria-hidden /> Done
                    </Button>
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>

      {career.length < MAX_CLUBS ? (
        <Button type="button" variant="outline" size="sm" className="w-fit" onClick={add}>
          <Plus data-icon="inline-start" aria-hidden /> Add another club
        </Button>
      ) : null}
    </fieldset>
  );
}
