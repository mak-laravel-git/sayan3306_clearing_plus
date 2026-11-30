import type { ReactNode } from "react"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "cn"

export type DataTableColumn<T> = {
  key: string
  header: string
  align?: "left" | "right" | "center"
  cell: (row: T) => ReactNode
  className?: string
}

/** A flush, edge-to-edge table for use inside `<Panel flush>` (Figma: rows 56px, 16/20px cell padding). */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  empty = "No records yet.",
}: {
  columns: DataTableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string
  empty?: string
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map((column) => (
            <TableHead
              key={column.key}
              className={cn(
                "px-5 text-xs font-semibold tracking-wide text-muted-foreground uppercase",
                column.align === "right" && "text-right",
                column.align === "center" && "text-center",
                column.className,
              )}
            >
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={columns.length} className="px-5 py-8 text-center text-sm text-muted-foreground">
              {empty}
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row) => (
            <TableRow key={rowKey(row)}>
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  className={cn(
                    "px-5 py-3.5 text-sm",
                    column.align === "right" && "text-right",
                    column.align === "center" && "text-center",
                    column.className,
                  )}
                >
                  {column.cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
