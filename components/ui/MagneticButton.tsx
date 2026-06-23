"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

type Variant = "solid" | "outline" | "accent" | "teal" | "outlineAccent";

type MagneticButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
};

const VARIANTS: Record<Variant, string> = {
  solid: "bg-charcoal text-cream hover:bg-teal",
  outline:
    "border-2 border-charcoal/15 text-charcoal hover:bg-charcoal hover:text-cream",
  accent: "bg-coral text-white hover:bg-teal",
  // Teal is the primary filled action colour; coral is the brighter "pop"
  // secondary used for outlined/decorative CTAs.
  teal: "bg-teal text-cream hover:bg-charcoal",
  outlineAccent:
    "border-2 border-coral/70 text-charcoal hover:bg-coral hover:text-white",
};

/**
 * A button/link that magnetically snaps toward the cursor and lifts on hover.
 * The inner label counter-moves slightly for a liquid feel. Magnetism is
 * disabled on touch devices (the styling/feedback still works).
 */
export function MagneticButton({
  children,
  href,
  variant = "solid",
  className = "",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const { isTouch, reducedMotion, ready } = useEnvironment();

  useLayoutEffect(() => {
    if (!ready || isTouch || reducedMotion || !ref.current) return;
    const el = ref.current;
    const label = labelRef.current!;
    const strength = 0.4;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: x * strength, y: y * strength, duration: 0.5, ease: "power3.out" });
      gsap.to(label, { x: x * strength * 0.35, y: y * strength * 0.35, duration: 0.5, ease: "power3.out" });
    };
    const onLeave = () => {
      gsap.to([el, label], { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch, reducedMotion, ready]);

  const cls = `group relative inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-bold transition-colors duration-300 ease-smooth active:scale-95 ${VARIANTS[variant]} ${className}`;
  const inner = <span ref={labelRef} className="inline-flex items-center gap-2">{children}</span>;

  if (href) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={cls}
        data-cursor="link"
        onClick={onClick}
      >
        {inner}
      </Link>
    );
  }
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={cls}
      data-cursor="link"
      onClick={onClick}
    >
      {inner}
    </button>
  );
}
