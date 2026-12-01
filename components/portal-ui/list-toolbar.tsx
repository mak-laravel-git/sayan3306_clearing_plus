"use client"

import { Search } from "lucide-react"
import type { ReactNode } from "react"

import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export type ToolbarFilter = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}

export type ToolbarTabs = {
  value: string
  onChange: (value: string) => void
  items: { value: string; label: string; count?: number }[]
}

/** Search box, select filters, status tabs and trailing actions: the bar above every list. */
export function ListToolbar({
  search,
  onSearchChange,
  placeholder = "Search…",
  filters,
  tabs,
  actions,
}: {
  search: string
  onSearchChange: (value: string) => void
  placeholder?: string
  filters?: ToolbarFilter[]
  tabs?: ToolbarTabs
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-3">
      {tabs ? (
        <Tabs value={tabs.value} onValueChange={tabs.onChange}>
          <TabsList className="h-auto flex-wrap justify-start">
            {tabs.items.map((item) => (
              <TabsTrigger key={item.value} value={item.value}>
                {item.label}
                {item.count !== undefined ? <span className="text-xs text-muted-foreground">{item.count}</span> : null}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        <InputGroup className="min-w-56 flex-1 sm:max-w-sm">
          <InputGroupAddon>
            <Search aria-hidden />
          </InputGroupAddon>
          <InputGroupInput value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder={placeholder} aria-label={placeholder} />
        </InputGroup>
        {filters?.map((filter) => (
          <Select key={filter.id} value={filter.value} onValueChange={filter.onChange}>
            <SelectTrigger className="w-40" aria-label={filter.label}>
              <SelectValue placeholder={filter.label} />
            </SelectTrigger>
            <SelectContent>
              {filter.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ))}
        {actions ? <div className="ml-auto flex items-center gap-2">{actions}</div> : null}
      </div>
    </div>
  )
}
