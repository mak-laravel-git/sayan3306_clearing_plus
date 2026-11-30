import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const PRIORITY_VARIANT: Record<string, "destructive" | "warning" | "neutral"> = {
  High: "destructive",
  Medium: "warning",
  Low: "neutral",
}

/** The repeated queue table used across the simple PPM list pages (item / priority / age). */
export function QueueTable({ rows }: { rows: { item: string; priority: string; age: string }[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Queue item</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Age</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.item}>
            <TableCell className="font-medium">{row.item}</TableCell>
            <TableCell>
              <Badge variant={PRIORITY_VARIANT[row.priority] ?? "neutral"}>{row.priority}</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">{row.age}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
