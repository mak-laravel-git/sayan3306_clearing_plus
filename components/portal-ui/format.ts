const date = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })

/** 14 Feb 2026, the same on the server and in the browser. */
export function formatDate(value: string | null | undefined): string {
  return value ? date.format(new Date(value)) : "—"
}

export function formatBytes(bytes: number): string {
  return bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`
}
