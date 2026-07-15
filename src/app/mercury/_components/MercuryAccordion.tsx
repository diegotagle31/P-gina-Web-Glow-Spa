"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";

// Mismo patrón que src/components/ui/Accordion.tsx, restilizado con
// bordes Slate y texto Ivory/Ash sobre el canvas Onyx.
export function MercuryAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col divide-y divide-mercury-slate-border/20 border-t border-b border-mercury-slate-border/20">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-arcadiaDisplay text-[18px] font-[480] text-mercury-ivory">
                {item.question}
              </span>
              <ChevronDown
                size={20}
                className={`shrink-0 text-mercury-cobalt transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pr-8 font-arcadia text-base leading-relaxed text-mercury-ash">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
