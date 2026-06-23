"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
  cursor?: "view" | "link";
};

/**
 * 3D physics-style tilt that tracks the mouse across the card, with a subtle
 * lift and glare. On touch devices it degrades to a plain elevation on tap/
 * scroll-in — no mouse tracking.
 */
export function TiltCard({
  children,
  className = "",
  max = 10,
  cursor = "view",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const { isTouch, reducedMotion, ready } = useEnvironment();

  useLayoutEffect(() => {
    if (!ready || isTouch || reducedMotion || !ref.current) return;
    const el = ref.current;
    const glare = glareRef.current!;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      gsap.to(el, {
        rotateY: (px - 0.5) * max * 2,
        rotateX: -(py - 0.5) * max * 2,
        y: -8,
        duration: 0.5,
        ease: "power2.out",
        transformPerspective: 900,
        transformOrigin: "center",
      });
      gsap.to(glare, {
        opacity: 0.18,
        x: `${(px - 0.5) * 60}%`,
        y: `${(py - 0.5) * 60}%`,
        duration: 0.5,
      });
    };
    const onLeave = () => {
      gsap.to(el, { rotateY: 0, rotateX: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" });
      gsap.to(glare, { opacity: 0, duration: 0.5 });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch, reducedMotion, ready, max]);

  return (
    <div
      ref={ref}
      data-cursor={cursor}
      className={`relative [transform-style:preserve-3d] ${className}`}
    >
      {children}
      <div
        ref={glareRef}
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-gradient-to-br from-white to-transparent opacity-0"
      />
    </div>
  );
}
