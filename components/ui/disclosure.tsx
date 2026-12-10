"use client"

import { ChevronRight } from "lucide-react"
import type { ReactNode } from "react"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "cn"

/** A heading that opens and closes its content: the shadcn replacement for the browser's `<details>`. */
export function Disclosure({ summary, children, className, triggerClassName }: { summary: ReactNode; children: ReactNode; className?: string; triggerClassName?: string }) {
  return (
    <Collapsible className={className}>
      <CollapsibleTrigger className={cn("group flex cursor-pointer items-center gap-1.5 text-left", triggerClassName)}>
        <ChevronRight className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-90" aria-hidden />
        {summary}
      </CollapsibleTrigger>
      <CollapsibleContent>{children}</CollapsibleContent>
    </Collapsible>
  )
}
