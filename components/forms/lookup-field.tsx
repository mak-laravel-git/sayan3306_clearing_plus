"use client";

import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "cn";

export type LookupItem = { id: number; label: string; detail?: string };

/** Pick one record by typing part of its name: results come from the server as the person types. */
export function LookupField({
  id,
  value,
  onChange,
  search,
  placeholder = "Search…",
  className,
}: {
  id?: string;
  value: LookupItem | null;
  onChange: (item: LookupItem | null) => void;
  search: (query: string) => Promise<LookupItem[]>;
  placeholder?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LookupItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.trim().length < 2) return;
    let current = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      const found = await search(query);
      if (current) {
        setResults(found);
        setLoading(false);
      }
    }, 250);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [query, search]);

  const shown = query.trim().length < 2 ? [] : results;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button id={id} type="button" variant="outline" role="combobox" aria-expanded={open} className={cn("h-10 w-full justify-between font-normal", !value && "text-muted-foreground", className)}>
          <span className="truncate">{value ? value.label : placeholder}</span>
          <ChevronsUpDown className="size-4 shrink-0 opacity-50" aria-hidden />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-(--radix-popover-trigger-width) min-w-64 p-2">
        <Input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Type at least 2 letters" aria-label="Search" />
        <ul className="mt-2 max-h-60 overflow-y-auto" role="listbox">
          {loading ? <li className="flex items-center gap-2 px-2 py-2 text-sm text-muted-foreground"><Loader2 className="size-4 animate-spin" aria-hidden /> Searching…</li> : null}
          {!loading && query.trim().length >= 2 && shown.length === 0 ? <li className="px-2 py-2 text-sm text-muted-foreground">Nothing found.</li> : null}
          {shown.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                role="option"
                aria-selected={value?.id === item.id}
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
                onClick={() => {
                  onChange(item);
                  setOpen(false);
                  setQuery("");
                }}
              >
                <Check className={cn("size-4 shrink-0", value?.id === item.id ? "opacity-100" : "opacity-0")} aria-hidden />
                <span className="min-w-0">
                  <span className="block truncate font-medium">{item.label}</span>
                  {item.detail ? <span className="block truncate text-xs text-muted-foreground">{item.detail}</span> : null}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
