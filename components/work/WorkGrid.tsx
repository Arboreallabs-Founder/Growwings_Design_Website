"use client";

import Link from "next/link";
import { useState } from "react";
import { CASE_FILE_DETAILS, WORK_FILTERS } from "@/lib/content";

function groupOf(category: string) {
  if (/website/i.test(category)) return "Website";
  if (/content/i.test(category)) return "Content";
  return "Branding";
}

const PROJECTS = Object.values(CASE_FILE_DETAILS);

export function WorkGrid() {
  const [filter, setFilter] = useState<(typeof WORK_FILTERS)[number]>("All");

  const visible = PROJECTS.filter(
    (p) => filter === "All" || groupOf(p.category) === filter
  );

  return (
    <section className="px-6 pb-16 md:px-8 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-teal">
          The Full Archive
        </p>

        {/* Filter tabs */}
        <div className="mb-10 flex flex-wrap gap-3">
          {WORK_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              data-cursor="link"
              className={`rounded-full border px-5 py-2 text-sm font-bold transition-all duration-300 ${
                filter === f
                  ? "border-charcoal bg-charcoal text-cream"
                  : "border-charcoal/15 text-charcoal/60 hover:border-charcoal/40 hover:text-charcoal"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* List view */}
        <ul className="border-t border-charcoal/12">
          {visible.map((p) => (
            <li key={p.slug} className="border-b border-charcoal/12">
              <Link
                href={`/work/${p.slug}`}
                data-cursor="view"
                className="group flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between md:gap-8 md:py-7"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-headline text-base italic text-charcoal/35">
                    {p.year}
                  </span>
                  <h3 className="font-headline text-2xl font-normal tracking-[-0.02em] transition-colors duration-300 group-hover:text-teal md:text-4xl">
                    {p.name}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {p.services.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-charcoal/15 px-3 py-1 text-xs font-semibold text-charcoal/55"
                    >
                      {s}
                    </span>
                  ))}
                  <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-teal">
                    {p.category}
                  </span>
                  <span
                    className="ml-1 hidden text-teal transition-transform duration-300 group-hover:translate-x-1 md:inline"
                    aria-hidden
                  >
                    →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {visible.length === 0 && (
          <p className="py-20 text-center text-charcoal/50">
            Nothing here yet — try another filter.
          </p>
        )}
      </div>
    </section>
  );
}
