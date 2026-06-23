"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useEnvironment } from "@/lib/hooks/useEnvironment";
import { SprintCard } from "@/components/sprints/SprintCard";

export type StackItem = {
  index: string;
  name: string;
  title: string;
  body: string;
  href: string;
  workOn?: readonly string[];
  outcome?: string;
};

// Per-card accent, cycled teal -> terracotta -> copper (brand palette).
const ACCENTS = [
  { text: "text-teal", chip: "border-teal/30 text-teal", rule: "border-teal" },
  { text: "text-terracotta", chip: "border-terracotta/30 text-terracotta", rule: "border-terracotta" },
  { text: "text-copper", chip: "border-copper/30 text-copper", rule: "border-copper" },
];

/**
 * Pinned vertical stacked-card scroll. The section pins; its intro headline
 * blurs and fades into the background while the cards rise from below and stack
 * (each slightly rotated) one per viewport of scroll. On touch / reduced-motion
 * it degrades to a static intro + a simple grid of SprintCards.
 */
export function SprintStack({
  intro,
  items,
}: {
  intro: React.ReactNode;
  items: StackItem[];
}) {
  const { isTouch, reducedMotion, ready } = useEnvironment();
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const pinned = ready && !isTouch && !reducedMotion;

  useLayoutEffect(() => {
    if (!pinned || !sectionRef.current) return;
    const section = sectionRef.current;
    const bg = bgRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];

    const ctx = gsap.context(() => {
      // Initial states: cards waiting below the fold, intro crisp.
      gsap.set(cards, { yPercent: 115, opacity: 0, rotate: 0 });
      if (bg) gsap.set(bg, { filter: "blur(0px)", opacity: 1, scale: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + window.innerHeight * items.length,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Background headline blurs + recedes as the first card arrives.
      if (bg) {
        tl.to(bg, { filter: "blur(14px)", opacity: 0.3, scale: 0.96, duration: 1, ease: "none" }, 0);
      }

      // Each card rises and settles into the stack, one scroll-segment apart.
      cards.forEach((card, i) => {
        const finalY = -6 + i * 3; // subtle downward step so the stack edges show
        const finalRotate = i % 2 === 0 ? -3 : 2.5; // alternating playful tilt
        tl.fromTo(
          card,
          { yPercent: 115, opacity: 0, rotate: i % 2 === 0 ? -8 : 7 },
          { yPercent: finalY, opacity: 1, rotate: finalRotate, duration: 1, ease: "power3.out" },
          i
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [pinned, items.length]);

  // Touch / reduced-motion: static intro + simple grid (reuses SprintCard).
  if (ready && !pinned) {
    return (
      <div className="py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-8">{intro}</div>
        <div className="mx-auto mt-10 grid max-w-7xl gap-5 px-6 sm:grid-cols-2 md:px-8">
          {items.map((it) => (
            <SprintCard
              key={it.href}
              index={it.index}
              name={it.name}
              title={it.title}
              body={it.body}
              href={it.href}
              workOn={it.workOn}
              outcome={it.outcome}
            />
          ))}
        </div>
      </div>
    );
  }

  // Desktop: pinned stacked-card scroll. Before hydration (ready === false) this
  // also renders, but cards sit at rest (no GSAP yet) — wrapped in h-screen so
  // there is no layout jump when the pin attaches.
  return (
    <div ref={sectionRef} className="relative h-screen overflow-hidden">
      {/* Background intro that blurs as you scroll in */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 will-change-[filter,transform] md:px-8"
      >
        <div className="mx-auto w-full max-w-5xl text-center">{intro}</div>
      </div>

      {/* Stacked cards — each layer fills the section and centers its card, so
          GSAP only drives the rise/tilt (no transform conflict with centering). */}
      <div className="absolute inset-0">
        {items.map((it, i) => (
          <div
            key={it.href}
            className="pointer-events-none absolute inset-0 flex items-center justify-center px-6"
            style={{ zIndex: 10 + i }}
          >
            <div
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="h-[clamp(440px,72vh,620px)] w-[clamp(300px,40vw,500px)]"
            >
              <StackCard item={it} accent={ACCENTS[i % ACCENTS.length]} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StackCard({
  item,
  accent,
}: {
  item: StackItem;
  accent: (typeof ACCENTS)[number];
}) {
  const chips = item.workOn?.slice(0, 4);
  return (
    <Link
      href={item.href}
      data-cursor="view"
      className="group pointer-events-auto relative flex h-full w-full flex-col rounded-[24px] border border-charcoal/8 bg-cream p-8 shadow-card-lg transition-shadow duration-500 hover:shadow-card md:p-10"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className={`rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-widest ${accent.chip}`}>
          {item.name} Sprint
        </span>
      </div>

      <h3 className="font-headline text-3xl font-normal leading-tight tracking-[-0.02em] text-charcoal md:text-4xl">
        {item.title}
      </h3>

      <p className="mt-4 max-w-md text-base leading-relaxed text-charcoal/70">{item.body}</p>

      {item.outcome && (
        <p className={`mt-5 border-l-2 pl-4 font-headline text-lg italic text-charcoal ${accent.rule}`}>
          {item.outcome}
        </p>
      )}

      <div className="mt-auto flex items-end justify-between pt-6">
        <div className="min-w-0">
          {chips && chips.length > 0 && (
            <ul className="mb-5 space-y-1">
              {chips.map((c) => (
                <li key={c} className="font-headline text-lg font-medium text-charcoal/80">
                  {c}
                </li>
              ))}
            </ul>
          )}
          <span className={`inline-flex items-center gap-2 font-bold ${accent.text}`}>
            Explore {item.name} Sprint
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </span>
        </div>
        <span className={`font-headline text-6xl font-normal italic leading-none ${accent.text} opacity-25`}>
          {item.index}
        </span>
      </div>
    </Link>
  );
}
