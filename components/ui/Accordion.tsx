"use client";

import { useState } from "react";

type Item = { q: string; a: string };

export function Accordion({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              data-cursor="link"
              className="flex w-full items-center justify-between gap-6 py-7 text-left"
              aria-expanded={isOpen}
            >
              <span
                className={`font-headline text-xl transition-colors duration-300 md:text-2xl ${
                  isOpen ? "text-teal" : "text-charcoal"
                }`}
              >
                {item.q}
              </span>
              <span
                className={`flex h-9 w-9 flex-none items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen ? "rotate-45 border-teal text-teal" : "border-charcoal/25 text-charcoal"
                }`}
                aria-hidden
              >
                <span className="text-xl leading-none">+</span>
              </span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-500 ease-smooth ${
                isOpen ? "grid-rows-[1fr] pb-7" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0">
                <p className="max-w-2xl text-lg leading-relaxed text-charcoal/70">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
