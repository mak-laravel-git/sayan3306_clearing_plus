/** Download rows as a CSV file in the browser. Every cell is quoted so commas and quotes stay safe. */
export function downloadCsv(filename: string, header: string[], rows: (string | number | null | undefined)[][]) {
  const quote = (cell: string | number | null | undefined) => `"${String(cell ?? "").replace(/"/g, '""')}"`
  const url = URL.createObjectURL(new Blob([[header, ...rows].map((line) => line.map(quote).join(",")).join("\n")], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
