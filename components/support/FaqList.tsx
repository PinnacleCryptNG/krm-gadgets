"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/business";

export function FaqList() {
  return (
    <Accordion
      type="single"
      collapsible
      className="rounded-lg border border-border px-4 sm:px-5"
    >
      {faqItems.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger className="min-h-12 py-4 text-base font-medium">
            {item.question}
          </AccordionTrigger>
          <AccordionContent>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {item.answer}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
