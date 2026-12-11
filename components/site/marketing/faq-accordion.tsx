"use client"

import { Plus, X } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SectionReveal } from "@/components/site/marketing/section-reveal"
import { cn } from "cn"

export type FaqItem = { question: string; answer: string }

export function FaqAccordion({
  items,
  className,
}: {
  items: readonly FaqItem[]
  className?: string
}) {
  return (
    <SectionReveal className={cn(className)}>
      <Accordion
        type="single"
        collapsible
        defaultValue="item-0"
        className="w-full"
      >
        {items.map((item, index) => (
          <AccordionItem
            key={item.question}
            value={`item-${index}`}
            className="border-b border-[#E2E8F0] px-0 last:border-b"
          >
            <AccordionTrigger
              className={cn(
                "group/faq items-center py-[22px] text-base/6 font-semibold text-[#0b1d33] hover:no-underline",
                "**:data-[slot=accordion-trigger-icon]:hidden",
              )}
            >
              <span className="pr-4 text-left">{item.question}</span>
              <span
                className={cn(
                  "ml-auto flex size-8 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] text-[#45556C] transition-colors",
                  "group-aria-expanded/faq:border-transparent group-aria-expanded/faq:bg-primary group-aria-expanded/faq:text-white",
                )}
                aria-hidden
              >
                <Plus className="size-4 group-aria-expanded/faq:hidden" strokeWidth={2} />
                <X className="hidden size-3.5 group-aria-expanded/faq:block" strokeWidth={2.5} />
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-sm/[22.75px] text-[#45556C]">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionReveal>
  )
}
