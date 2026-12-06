"use client";

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { cn } from "cn";

type ComboboxFieldProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder?: string;
  emptyText?: string;
  /** Shows a clear button, for choices that may stay empty. */
  clearable?: boolean;
  required?: boolean;
  disabled?: boolean;
  className?: string;
};

/** A dropdown the person can also type into to narrow the list. Plain string value. */
export function ComboboxField({ id, value, onChange, options, placeholder = "Search…", emptyText = "Nothing found.", clearable, required, disabled, className }: ComboboxFieldProps) {
  return (
    <Combobox items={options} value={value === "" ? null : value} onValueChange={(next) => onChange(next ?? "")} disabled={disabled}>
      <ComboboxInput id={id} placeholder={placeholder} required={required} showClear={clearable && value !== ""} disabled={disabled} className={cn("h-10 w-full", className)} />
      <ComboboxContent>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(option: string) => (
            <ComboboxItem key={option} value={option}>
              {option}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
