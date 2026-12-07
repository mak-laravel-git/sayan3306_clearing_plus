"use client";

import { ComboboxField } from "@/components/forms/combobox-field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "cn";

export type SelectOption = { value: string; label?: string };

/** What a Radix item cannot hold: an empty value. It stands for "nothing chosen". */
const NONE = "__none__";

type SelectFieldProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly (SelectOption | string)[];
  placeholder?: string;
  /** Adds a first row with this label that clears the choice; leave out when a choice is required. */
  clearLabel?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

/** From this many options a plain list is slow to scan, so the person gets a field they can type into. */
export const SEARCHABLE_FROM = 10;

/** The one dropdown for forms: shadcn Select with a plain string value, never the browser's own list. Long lists become searchable. */
export function SelectField({ id, value, onChange, options, placeholder = "Choose…", clearLabel, required, disabled, className }: SelectFieldProps) {
  if (options.length >= SEARCHABLE_FROM) {
    const items = options.map((option) => (typeof option === "string" ? { value: option, label: option } : { value: option.value, label: option.label ?? option.value }));
    const labels = items.map((item) => item.label);

    return (
      <ComboboxField
        id={id}
        options={labels}
        value={items.find((item) => item.value === value)?.label ?? ""}
        onChange={(label) => onChange(items.find((item) => item.label === label)?.value ?? "")}
        placeholder={placeholder === "Choose…" ? "Search…" : placeholder}
        clearable={Boolean(clearLabel)}
        required={required}
        disabled={disabled}
        className={className}
      />
    );
  }

  return (
    <Select
      value={value === "" ? undefined : value}
      onValueChange={(next) => onChange(next === NONE ? "" : next)}
      required={required}
      disabled={disabled}
    >
      <SelectTrigger id={id} className={cn("h-10 w-full", className)}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent position="popper" className="max-h-72">
        {clearLabel ? <SelectItem value={NONE}>{clearLabel}</SelectItem> : null}
        {options.map((option) => {
          const item = typeof option === "string" ? { value: option } : option;
          return (
            <SelectItem key={item.value} value={item.value}>
              {item.label ?? item.value}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
