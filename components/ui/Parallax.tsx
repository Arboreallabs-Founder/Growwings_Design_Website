"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

type ParallaxProps = {
  children: React.ReactNode;
  /** Positive = element drifts up faster than scroll; negative = slower/down. */
  speed?: number;
  className?: string;
  as?: "div" | "span" | "section";
};

/**
 * Wraps content in a scroll-scrubbed vertical drift. Composed liberally across
 * every page so backgrounds, type, and imagery all move at slightly different
 * speeds — the continuous, site-wide parallax. No-ops for reduced motion.
 */
export function Parallax({
  children,
  speed = 0.15,
  className,
  as = "div",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, ready } = useEnvironment();

  useLayoutEffect(() => {
    if (!ready || reducedMotion || !ref.current) return;
    const el = ref.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: speed * 50 },
        {
          yPercent: -speed * 50,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [speed, reducedMotion, ready]);

  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/**
 * Generic on-scroll reveal (fade + rise). Used for cards, images, paragraphs.
 */
export function Reveal({
  children,
  className,
  y = 40,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, ready } = useEnvironment();

  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    const el = ref.current;
    if (reducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [y, delay, reducedMotion, ready]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
