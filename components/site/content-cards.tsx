/** A date the way the public pages show it (UK format, "27 November 2026"), or null when there is none. */
export function formatDate(value: string | null): string | null {
  if (!value) return null
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value))
}
