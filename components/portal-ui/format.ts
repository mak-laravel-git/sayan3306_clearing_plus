const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

/** UK format with the month in full, 1 December 2026: the same on the server and in the browser. */
export function formatDate(value: string | null | undefined): string {
  return value ? date.format(new Date(value)) : "—"
}

export function formatBytes(bytes: number): string {
  return bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`
}
