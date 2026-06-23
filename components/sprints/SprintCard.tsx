"use client";

import Link from "next/link";
import { useState } from "react";

type SprintCardProps = {
  index: string;
  name: string; // e.g. "Brand"
  title: string; // headline / tagline
  body: string;
  href: string;
  workOn?: readonly string[];
  outcome?: string;
};

/**
 * A single sprint card for the horizontal track. Brand-styled (hairline, 24px,
 * flat) with an optional expandable "What we work on" list.
 */
export function SprintCard({ index, name, title, body, href, workOn, outcome }: SprintCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className="flex w-[clamp(290px,82vw,380px)] shrink-0 snap-start flex-col rounded-[24px] border border-charcoal/8 bg-white p-8 shadow-card transition-shadow duration-500 hover:shadow-card-lg">
      <div className="mb-7 flex items-start justify-between">
        <span className="font-headline text-5xl italic text-charcoal/15">{index}</span>
        <span className="rounded-full border border-teal/30 px-3 py-1 text-xs font-bold uppercase tracking-widest text-teal">
          {name} Sprint
        </span>
      </div>

      <p className="font-headline text-2xl italic text-teal">{name}</p>
      <h3 className="mt-1 font-headline text-2xl font-normal leading-snug tracking-[-0.02em] md:text-3xl">
        {title}
      </h3>

      <p className="mt-5 text-base leading-relaxed text-charcoal/70">{body}</p>

      {outcome && (
        <p className="mt-6 border-l-2 border-teal pl-4 font-headline text-lg italic text-charcoal">
          {outcome}
        </p>
      )}

      {workOn && workOn.length > 0 && (
        <div className="mt-6 border-t border-charcoal/10 pt-4">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            data-cursor="link"
            className="flex w-full items-center justify-between text-xs font-bold uppercase tracking-widest text-charcoal/70"
          >
            What we work on
            <span className={`text-lg leading-none transition-transform duration-300 ${open ? "rotate-45 text-teal" : ""}`}>
              +
            </span>
          </button>
          <div className={`grid overflow-hidden transition-all duration-500 ease-smooth ${open ? "grid-rows-[1fr] pt-4" : "grid-rows-[0fr]"}`}>
            <div className="min-h-0">
              <div className="flex flex-wrap gap-2">
                {workOn.map((w) => (
                  <span key={w} className="rounded-full border border-charcoal/10 px-3 py-1.5 text-xs font-semibold text-charcoal/70">
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <Link
        href={href}
        data-cursor="link"
        className="group mt-8 inline-flex items-center gap-2 font-bold text-teal transition-all duration-300 hover:gap-4"
      >
        Explore {name} Sprint
        <span aria-hidden>→</span>
      </Link>
    </article>
  );
}
