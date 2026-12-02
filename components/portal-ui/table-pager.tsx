"use client"

import { useState } from "react"

import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

/** Slices a filtered list into pages. Call `reset()` when a filter changes. */
export function usePager<T>(items: T[], size = 6) {
  const [requested, setPage] = useState(1)
  const pageCount = Math.max(1, Math.ceil(items.length / size))
  const page = Math.min(requested, pageCount)

  return {
    page,
    pageCount,
    size,
    total: items.length,
    slice: items.slice((page - 1) * size, page * size),
    setPage,
    reset: () => setPage(1),
  }
}

export type Pager = ReturnType<typeof usePager>

/** "Showing 1–6 of 14" with previous / numbered / next links. */
export function TablePager({ pager, noun = "results" }: { pager: Pick<Pager, "page" | "pageCount" | "size" | "total" | "setPage"> ; noun?: string }) {
  const from = pager.total === 0 ? 0 : (pager.page - 1) * pager.size + 1
  const to = Math.min(pager.page * pager.size, pager.total)
  const go = (page: number) => (event: React.MouseEvent) => {
    event.preventDefault()
    if (page >= 1 && page <= pager.pageCount) pager.setPage(page)
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 pt-4 text-sm text-muted-foreground">
      <p>
        Showing {from}–{to} of {pager.total} {noun}
      </p>
      {pager.pageCount > 1 ? (
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" onClick={go(pager.page - 1)} aria-disabled={pager.page === 1} />
            </PaginationItem>
            {Array.from({ length: pager.pageCount }, (_, index) => index + 1).map((number) => (
              <PaginationItem key={number}>
                <PaginationLink href="#" isActive={number === pager.page} onClick={go(number)}>
                  {number}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext href="#" onClick={go(pager.page + 1)} aria-disabled={pager.page === pager.pageCount} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      ) : null}
    </div>
  )
}
