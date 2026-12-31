'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import type { FaqItem } from '@/lib/types'

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion className="rounded-lg border border-border bg-card">
      {items.map((item) => (
        <AccordionItem key={item.question} value={item.question} className="border-border px-5 md:px-6">
          <AccordionTrigger className="min-h-14 items-center rounded-none py-4 font-display text-base font-semibold text-primary hover:no-underline">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
            <p>{item.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
