"use client";

import { format } from "date-fns";

import { DatePicker, type DatePickerProps } from "@/components/forms/date-picker";

function parse(value: string): Date | undefined {
  if (!value) return undefined;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

type DateFieldProps = Omit<DatePickerProps, "value" | "onChange"> & {
  /** A day as `YYYY-MM-DD`, or an empty string for none. */
  value: string;
  onChange: (value: string) => void;
};

/** DatePicker for forms that keep the day as a `YYYY-MM-DD` string; replaces `<input type="date">`. */
export function DateField({ value, onChange, startMonth = new Date(2000, 0), endMonth = new Date(2100, 11), ...props }: DateFieldProps) {
  return (
    <DatePicker
      {...props}
      value={parse(value)}
      startMonth={startMonth}
      endMonth={endMonth}
      onChange={(date) => onChange(date ? format(date, "yyyy-MM-dd") : "")}
    />
  );
}
