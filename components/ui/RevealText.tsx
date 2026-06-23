"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

type RevealTextProps = {
  text: string;
  className?: string;
  /** Render each word inside an overflow-clipped line for a "mask up" reveal. */
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  trigger?: boolean; // animate on scroll into view (default) vs on mount
  /** Word indices (0-based, space-split) to tint with `accentColor`. */
  accentWords?: number[];
  /** Tailwind text-color class applied to the words in `accentWords`. */
  accentColor?: string;
};

/**
 * Kinetic typography: splits a string into words, clips each line, and rises
 * the words into view with a stagger. Pure CSS/GSAP — no paid SplitText plugin.
 */
export function RevealText({
  text,
  className,
  as = "h2",
  delay = 0,
  stagger = 0.06,
  trigger = true,
  accentWords,
  accentColor = "",
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, ready } = useEnvironment();
  const words = text.split(" ");

  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    const el = ref.current;
    const wordEls = el.querySelectorAll<HTMLElement>(".reveal-word");

    if (reducedMotion) {
      gsap.set(wordEls, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordEls,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power4.out",
          stagger,
          delay,
          scrollTrigger: trigger
            ? { trigger: el, start: "top 88%" }
            : undefined,
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reducedMotion, ready, stagger, delay, trigger]);

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="reveal-line">
          <span
            className={`reveal-word ${accentWords?.includes(i) ? accentColor : ""}`}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
