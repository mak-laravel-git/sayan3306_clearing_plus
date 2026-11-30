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
        className="w-full border-y border-secondary/10"
      >
        {items.map((item, index) => (
          <AccordionItem
            key={item.question}
            value={`item-${index}`}
            className="border-secondary/10 px-0"
          >
            <AccordionTrigger
              className={cn(
                "group/faq items-center py-5 text-base font-semibold text-foreground hover:no-underline md:text-lg",
                "**:data-[slot=accordion-trigger-icon]:hidden",
              )}
            >
              <span className="pr-4 text-left">{item.question}</span>
              <span
                className={cn(
                  "ml-auto flex size-8 shrink-0 items-center justify-center rounded-full border border-secondary/15 text-muted-foreground transition-colors",
                  "group-aria-expanded/faq:border-transparent group-aria-expanded/faq:bg-primary group-aria-expanded/faq:text-white",
                )}
                aria-hidden
              >
                <Plus className="size-4 group-aria-expanded/faq:hidden" strokeWidth={2} />
                <X className="hidden size-3.5 group-aria-expanded/faq:block" strokeWidth={2.5} />
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-7 text-secondary/65">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionReveal>
  )
}
