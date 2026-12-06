"use client";

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import type { ReactNode } from "react";

import { InputGroupAddon } from "@/components/ui/input-group";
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
  /** Draws each option, for example with a flag in front of the name. */
  renderOption?: (option: string) => ReactNode;
  /** Shown inside the field before the text, for the chosen option. */
  leading?: ReactNode;
};

/** A dropdown the person can also type into to narrow the list. Plain string value. */
export function ComboboxField({ id, value, onChange, options, placeholder = "Search…", emptyText = "Nothing found.", clearable, required, disabled, className, renderOption, leading }: ComboboxFieldProps) {
  return (
    <Combobox items={options} value={value === "" ? null : value} onValueChange={(next) => onChange(next ?? "")} disabled={disabled}>
      <ComboboxInput id={id} placeholder={placeholder} required={required} showClear={clearable && value !== ""} disabled={disabled} className={cn("h-10 w-full", className)}>
        {leading ? <InputGroupAddon align="inline-start">{leading}</InputGroupAddon> : null}
      </ComboboxInput>
      <ComboboxContent>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(option: string) => (
            <ComboboxItem key={option} value={option}>
              {renderOption ? renderOption(option) : option}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
