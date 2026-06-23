"use client";

import { useEffect, useRef } from "react";
import { pointer, decayPointerVelocity } from "@/lib/pointer";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

type CursorMode = "default" | "link" | "drag" | "view";

const LABELS: Record<CursorMode, string> = {
  default: "",
  link: "",
  drag: "Drag",
  view: "View",
};

/**
 * Physics-lerped custom cursor: a soft dot + an outer ring that trails with
 * spring-like easing and morphs based on what's underneath the pointer.
 * Reads context via `data-cursor="link|drag|view"` attributes on elements.
 * Disabled entirely on touch devices and for reduced-motion users.
 */
export function CustomCursor() {
  const { isTouch, reducedMotion, ready } = useEnvironment();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const mode = useRef<CursorMode>("default");

  const enabled = ready && !isTouch && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;
    document.body.setAttribute("data-custom-cursor", "true");

    const ring = ringRef.current!;
    const dot = dotRef.current!;
    const label = labelRef.current!;

    let rx = pointer.x;
    let ry = pointer.y;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;

    const resolveMode = (el: Element | null): CursorMode => {
      const target = el?.closest<HTMLElement>("[data-cursor]");
      if (target) return (target.dataset.cursor as CursorMode) ?? "default";
      if (el?.closest("a, button, [role='button'], input, textarea, select"))
        return "link";
      return "default";
    };

    const onOver = (e: MouseEvent) => {
      const next = resolveMode(e.target as Element);
      if (next === mode.current) return;
      mode.current = next;
      targetScale = next === "drag" || next === "view" ? 2.6 : next === "link" ? 1.9 : 1;
      label.textContent = LABELS[next];
      ring.dataset.mode = next;
    };

    const loop = () => {
      // Ring trails with easing; dot tracks tightly.
      rx += (pointer.x - rx) * 0.18;
      ry += (pointer.y - ry) * 0.18;
      scale += (targetScale - scale) * 0.15;

      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;

      decayPointerVelocity();
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mouseover", onOver, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mouseover", onOver);
      document.body.removeAttribute("data-custom-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-charcoal mix-blend-difference"
      />
      <div
        ref={ringRef}
        data-mode="default"
        className="fixed left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/40 text-[10px] font-bold uppercase tracking-widest text-charcoal mix-blend-difference transition-colors duration-300 data-[mode=view]:border-teal data-[mode=drag]:border-terracotta"
      >
        <span ref={labelRef} className="opacity-90" />
      </div>
    </div>
  );
}
