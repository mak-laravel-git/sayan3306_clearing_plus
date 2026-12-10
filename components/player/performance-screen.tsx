"use client";

import { BadgeCheck, ChevronDown, Lock, Trash2, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import { deletePerformanceAction, savePerformanceAction, uploadPerformanceReportAction } from "@/app/(player)/player/performance/actions";
import { MonthField } from "@/components/forms/month-field";
import { SelectField } from "@/components/forms/select-field";
import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { PerformanceCategory, PerformanceOverview, PerformanceSource, PerformanceTest } from "@/lib/registration/performance";

const SOURCE_LABEL: Record<PerformanceSource, string> = {
  academy: "Academy or club test",
  independent: "Independent test",
  self_recorded: "Recorded by me",
};

/** A month the test cannot be in the future, so the picker stops at this month. */
const thisMonth = () => new Date().toISOString().slice(0, 7);

/**
 * Eight optional categories. Everything is optional, can change at any time (also after approval),
 * and a result stays "Self-reported" until our team has checked it against a report.
 */
export function PerformanceScreen({ overview }: { overview: PerformanceOverview }) {
  const byCategory = new Map(overview.tests.map((test) => [test.category, test]));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Player"
        title="Performance testing"
        description="Add results from academy or fitness tests. Every category is optional, you can change them whenever you like, and you can add them after your registration is approved. Results start as Self-reported. They become Verified once our team has checked them against your report."
      />

      <div className="flex flex-col gap-3">
        {overview.categories.map((category) => (
          <CategoryCard key={category.key} category={category} test={byCategory.get(category.key) ?? null} sources={overview.sources} />
        ))}
      </div>
    </div>
  );
}

function CategoryCard({ category, test, sources }: { category: PerformanceCategory; test: PerformanceTest | null; sources: PerformanceSource[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const [testedOn, setTestedOn] = useState(test?.tested_on ?? "");
  const [source, setSource] = useState<string>(test?.source ?? "");
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(category.metrics.map((metric) => [metric.key, test?.metrics[metric.key] !== undefined ? String(test.metrics[metric.key]) : ""])));

  function done(result: { ok: boolean; message: string }) {
    if (result.ok) {
      toast.success(result.message);
      router.refresh();
    } else {
      toast.error(result.message);
    }
  }

  function save() {
    const metrics: Record<string, number> = {};
    for (const metric of category.metrics) {
      const raw = values[metric.key]?.trim();
      if (!raw) continue;
      const value = Number(raw);
      if (Number.isNaN(value) || value < metric.min || value > metric.max) {
        return void toast.error(`${metric.label} must be between ${metric.min} and ${metric.max} ${metric.unit}.`);
      }
      metrics[metric.key] = value;
    }
    if (Object.keys(metrics).length === 0) return void toast.error("Add at least one result, or leave this category empty.");
    if (!testedOn) return void toast.error("Choose the month and year of the test.");
    if (!source) return void toast.error("Say where the results came from.");

    start(async () => done(await savePerformanceAction(category.key, { tested_on: testedOn, source: source as PerformanceSource, metrics })));
  }

  function upload(file: File | undefined) {
    if (!file) return;
    const body = new FormData();
    body.set("file", file);
    start(async () => done(await uploadPerformanceReportAction(category.key, body)));
  }

  return (
    <Panel
      title={category.label}
      action={
        <div className="flex items-center gap-2">
          {test ? <Badge variant={test.verification === "verified" ? "success" : "neutral"}>{test.verification === "verified" ? <BadgeCheck className="mr-1 size-3.5" aria-hidden /> : null}{test.verification_label}</Badge> : <Badge variant="neutral">Optional</Badge>}
          <Button type="button" variant="ghost" size="sm" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {test ? "Edit" : "Add"} <ChevronDown className={`ml-1 size-4 transition ${open ? "rotate-180" : ""}`} aria-hidden />
          </Button>
        </div>
      }
    >
      {category.sensitive ? (
        <p className="mb-3 flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-700">
          <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          Body measurements are sensitive. They are never shown to clubs for a player under 18.
        </p>
      ) : null}

      {test && !open ? (
        <dl className="grid gap-2 text-sm sm:grid-cols-3">
          {category.metrics.filter((metric) => test.metrics[metric.key] !== undefined).map((metric) => (
            <div key={metric.key}>
              <dt className="text-xs text-muted-foreground">{metric.label}</dt>
              <dd className="font-semibold">{test.metrics[metric.key]} {metric.unit}</dd>
            </div>
          ))}
          <div>
            <dt className="text-xs text-muted-foreground">Tested</dt>
            <dd className="font-semibold">{new Date(`${test.tested_on}-01`).toLocaleDateString("en-GB", { month: "long", year: "numeric" })} · {SOURCE_LABEL[test.source]}</dd>
          </div>
        </dl>
      ) : null}

      {!test && !open ? <p className="text-sm text-muted-foreground">Nothing added. You can leave this empty.</p> : null}

      {open ? (
        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {category.metrics.map((metric) => (
              <div key={metric.key} className="grid gap-1.5">
                <Label htmlFor={`${category.key}-${metric.key}`}>{metric.label} ({metric.unit})</Label>
                <Input
                  id={`${category.key}-${metric.key}`}
                  type="number"
                  inputMode="decimal"
                  step="any"
                  min={metric.min}
                  max={metric.max}
                  placeholder={`${metric.min} to ${metric.max}`}
                  value={values[metric.key] ?? ""}
                  onChange={(event) => setValues((current) => ({ ...current, [metric.key]: event.target.value }))}
                />
              </div>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor={`${category.key}-month`}>Month and year of the test</Label>
              <MonthField id={`${category.key}-month`} max={thisMonth()} value={testedOn} onChange={setTestedOn} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={`${category.key}-source`}>Where did it come from?</Label>
              <SelectField id={`${category.key}-source`} options={sources.map((value) => ({ value, label: SOURCE_LABEL[value] }))} value={source} onChange={setSource} />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" disabled={pending} onClick={save}>{pending ? "Saving…" : "Save results"}</Button>
            {test ? (
              <>
                <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png,.heic,.heif" className="sr-only" tabIndex={-1} onChange={(event) => upload(event.target.files?.[0])} />
                <Button type="button" variant="outline" disabled={pending} onClick={() => fileRef.current?.click()}>
                  <Upload data-icon="inline-start" aria-hidden />
                  {test.has_report ? "Replace report" : "Add a report (optional)"}
                </Button>
                <Button type="button" variant="ghost" disabled={pending} onClick={() => start(async () => done(await deletePerformanceAction(category.key)))}>
                  <Trash2 data-icon="inline-start" aria-hidden />
                  Remove
                </Button>
              </>
            ) : null}
          </div>
          {test?.has_report ? <p className="text-xs text-muted-foreground">Report: {test.report_name}. It is private: clubs never see it.</p> : null}
          {test?.verification === "verified" ? <p className="text-xs text-muted-foreground">Changing a verified result sets it back to Self-reported until our team checks it again.</p> : null}
        </div>
      ) : null}
    </Panel>
  );
}
