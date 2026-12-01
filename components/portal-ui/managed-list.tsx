"use client"

import { ChevronLeft, ChevronRight, MoreHorizontal, Search, type LucideIcon } from "lucide-react"
import { useMemo, useState, type ReactNode } from "react"

import { DataTable, type DataTableColumn } from "@/components/portal-ui/data-table"
import { Panel } from "@/components/portal-ui/panel"
import { previewToast } from "@/components/portal-ui/preview-toast"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export type ListFilter<T> = { key: string; label: string; options: string[]; get: (row: T) => string }
export type ListTab<T> = { value: string; label: string; match: (row: T) => boolean }
export type RowAction<T> = {
  label: string
  icon?: LucideIcon
  /** Defaults to a "Preview" toast: the backend for this action does not exist yet. */
  onSelect?: (row: T) => void
  destructive?: boolean
  separatorBefore?: boolean
}
export type RowDetail = {
  title: string
  description?: string
  fields: { label: string; value: ReactNode }[]
  footer?: ReactNode
}

const ANY = "__any"

type BadgeVariant = "soft" | "success" | "warning" | "destructive" | "neutral" | "outline" | "secondary"

/** A status pill; unknown statuses fall back to neutral. */
export function StatusPill({ status, tones }: { status: string; tones: Record<string, BadgeVariant> }) {
  return <Badge variant={tones[status] ?? "neutral"}>{status}</Badge>
}

/**
 * The full list UI of a dashboard page: search, select filters, status tabs, a data table with a row menu,
 * a detail sheet and a pagination footer. Filtering and paging run client-side over `rows`.
 */
export function ManagedList<T>({
  title,
  description,
  rows,
  columns,
  rowKey,
  searchText,
  searchPlaceholder = "Search…",
  filters = [],
  tabs,
  actions,
  detail,
  pageSize = 6,
  empty,
  toolbarEnd,
}: {
  title?: string
  description?: string
  rows: T[]
  columns: DataTableColumn<T>[]
  rowKey: (row: T) => string
  searchText: (row: T) => string
  searchPlaceholder?: string
  filters?: ListFilter<T>[]
  tabs?: ListTab<T>[]
  actions?: (row: T) => RowAction<T>[]
  detail?: (row: T) => RowDetail
  pageSize?: number
  empty?: string
  toolbarEnd?: ReactNode
}) {
  const [query, setQuery] = useState("")
  const [tab, setTab] = useState(tabs?.[0]?.value ?? "")
  const [selected, setSelected] = useState<Record<string, string>>({})
  const [page, setPage] = useState(1)
  const [open, setOpen] = useState<T | null>(null)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const activeTab = tabs?.find((item) => item.value === tab)
    return rows.filter((row) => {
      if (needle && !searchText(row).toLowerCase().includes(needle)) return false
      if (activeTab && !activeTab.match(row)) return false
      return filters.every((filter) => !selected[filter.key] || selected[filter.key] === ANY || filter.get(row) === selected[filter.key])
    })
  }, [rows, query, tab, selected, tabs, filters, searchText])

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * pageSize, current * pageSize)

  const allColumns: DataTableColumn<T>[] = actions
    ? [
        ...columns,
        {
          key: "__actions",
          header: "",
          align: "right",
          className: "w-14",
          cell: (row) => (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon-sm" aria-label="Row actions">
                  <MoreHorizontal />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {detail ? <DropdownMenuItem onSelect={() => setOpen(row)}>View details</DropdownMenuItem> : null}
                {actions(row).map((action) => (
                  <div key={action.label}>
                    {action.separatorBefore ? <DropdownMenuSeparator /> : null}
                    <DropdownMenuItem
                      variant={action.destructive ? "destructive" : "default"}
                      onSelect={() => (action.onSelect ? action.onSelect(row) : previewToast(action.label))}
                    >
                      {action.icon ? <action.icon /> : null}
                      {action.label}
                    </DropdownMenuItem>
                  </div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ),
        },
      ]
    : columns

  const detailData = open && detail ? detail(open) : null

  return (
    <Panel title={title} description={description} flush contentClassName="space-y-4">
      <div className="flex flex-wrap items-center gap-3 px-6">
        {tabs ? (
          <Tabs
            value={tab}
            onValueChange={(value) => {
              setTab(value)
              setPage(1)
            }}
          >
            <TabsList>
              {tabs.map((item) => (
                <TabsTrigger key={item.value} value={item.value} className="px-3">
                  {item.label}
                  <span className="text-xs text-muted-foreground">{rows.filter(item.match).length}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        ) : null}
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <InputGroup className="w-64">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              placeholder={searchPlaceholder}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              aria-label="Search"
            />
          </InputGroup>
          {filters.map((filter) => (
            <Select
              key={filter.key}
              value={selected[filter.key] ?? ANY}
              onValueChange={(value) => {
                setSelected((previous) => ({ ...previous, [filter.key]: value }))
                setPage(1)
              }}
            >
              <SelectTrigger className="w-40" aria-label={filter.label}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>{filter.label}</SelectItem>
                {filter.options.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
          {toolbarEnd}
        </div>
      </div>

      <DataTable columns={allColumns} rows={visible} rowKey={rowKey} empty={empty ?? "No records match these filters."} />

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 px-6 pt-4">
        <p className="text-sm text-muted-foreground">
          {filtered.length === 0 ? "0 results" : `Showing ${(current - 1) * pageSize + 1}–${Math.min(current * pageSize, filtered.length)} of ${filtered.length}`}
        </p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon-sm" aria-label="Previous page" disabled={current <= 1} onClick={() => setPage(current - 1)}>
            <ChevronLeft />
          </Button>
          {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
            <Button key={number} variant={number === current ? "default" : "ghost"} size="icon-sm" onClick={() => setPage(number)}>
              {number}
            </Button>
          ))}
          <Button variant="outline" size="icon-sm" aria-label="Next page" disabled={current >= pages} onClick={() => setPage(current + 1)}>
            <ChevronRight />
          </Button>
        </div>
      </div>

      <Sheet open={open !== null} onOpenChange={(next) => (next ? null : setOpen(null))}>
        <SheetContent className="sm:max-w-md">
          {detailData ? (
            <>
              <SheetHeader>
                <SheetTitle>{detailData.title}</SheetTitle>
                {detailData.description ? <SheetDescription>{detailData.description}</SheetDescription> : null}
              </SheetHeader>
              <dl className="flex flex-col gap-4 px-4 text-sm">
                {detailData.fields.map((field) => (
                  <div key={field.label} className="flex items-start justify-between gap-4 border-b border-border/70 pb-3">
                    <dt className="text-muted-foreground">{field.label}</dt>
                    <dd className="text-right font-medium text-foreground">{field.value}</dd>
                  </div>
                ))}
              </dl>
              <SheetFooter>
                {detailData.footer ?? (
                  <Button variant="outline" onClick={() => setOpen(null)}>
                    Close
                  </Button>
                )}
              </SheetFooter>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </Panel>
  )
}
