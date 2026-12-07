import "flag-icons/css/flag-icons.min.css";

import { flagCode } from "@/lib/football-options";
import { cn } from "cn";

/** A country flag as a small picture, because the flag letters people type do not draw as flags on Windows. */
export function Flag({ country, className }: { country: string; className?: string }) {
  const code = flagCode(country);
  if (!code) return null;

  return <span aria-hidden className={cn(`fi fi-${code} shrink-0 rounded-[2px]`, className)} />;
}
