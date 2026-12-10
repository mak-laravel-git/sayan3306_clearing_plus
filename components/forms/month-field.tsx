"use client";

import { SelectField } from "@/components/forms/select-field";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** A month and a year as two shadcn selects; keeps `YYYY-MM` (or an empty string). Replaces `<input type="month">`. */
export function MonthField({ id, value, onChange, max, years = 12 }: { id?: string; value: string; onChange: (value: string) => void; max?: string; years?: number }) {
  const [year = "", month = ""] = value.split("-");
  const lastYear = Number((max ?? new Date().toISOString().slice(0, 7)).slice(0, 4));
  const lastMonth = max ? Number(max.slice(5, 7)) : 12;

  const yearOptions = Array.from({ length: years }, (_, index) => String(lastYear - index));
  const monthOptions = MONTHS.map((label, index) => ({ value: String(index + 1).padStart(2, "0"), label })).filter((option) => !(year === String(lastYear) && Number(option.value) > lastMonth));

  function change(nextYear: string, nextMonth: string) {
    if (!nextYear || !nextMonth) return onChange(nextYear || nextMonth ? `${nextYear}-${nextMonth}` : "");
    onChange(`${nextYear}-${nextMonth}`);
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <SelectField id={id} value={month} onChange={(next) => change(year, next)} options={monthOptions} placeholder="Month" />
      <SelectField value={year} onChange={(next) => change(next, month)} options={yearOptions} placeholder="Year" />
    </div>
  );
}
