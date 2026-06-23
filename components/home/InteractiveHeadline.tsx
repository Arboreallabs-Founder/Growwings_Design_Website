"use client";

import { useEffect, useRef } from "react";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

type Line = { text: string; italic?: boolean; delay?: string; color?: string };

const MIN_W = 400; // resting weight (thin/etched)
const MAX_W = 900; // weight directly under the cursor
const RADIUS = 190; // px of cursor influence
const EASE = 0.16; // spring-ish smoothing toward target

/**
 * Cursor-driven variable typography: each character's font weight swells toward
 * MAX_W as the cursor nears it and eases back to MIN_W, with spring smoothing.
 * Clicking sends a shockwave — an expanding ring of weight across the letters.
 * Requires Playfair Display loaded as a variable font. Static on touch /
 * reduced-motion.
 */
export function InteractiveHeadline({
  lines,
  className = "",
  as = "h1",
  nowrap = false,
}: {
  lines: Line[];
  className?: string;
  /** Heading tag to render. */
  as?: "h1" | "h2";
  /** Force each line onto a single line (hero). Off = wrap naturally (page titles). */
  nowrap?: boolean;
}) {
  const { isTouch, reducedMotion, ready } = useEnvironment();
  const charsRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    if (!ready || reducedMotion || isTouch) return;
    const chars = charsRef.current.filter(Boolean);
    if (!chars.length) return;

    const cur = new Float32Array(chars.length).fill(MIN_W);
    const mouse = { x: -99999, y: -99999 };
    let wave: { x: number; y: number; t: number } | null = null;
    let raf = 0;
    let cancelled = false;
    let resizeT = 0;

    // Lock each glyph's box to its resting (MIN_W) width so a heavier weight
    // thickens the letter IN PLACE — it never pushes neighbours or re-wraps the
    // lines on hover. Re-measured on resize (font-size is viewport-relative).
    const lockWidths = () => {
      for (let i = 0; i < chars.length; i++) {
        chars[i].style.width = "auto";
        chars[i].style.fontVariationSettings = `'wght' ${MIN_W}`;
      }
      for (let i = 0; i < chars.length; i++) {
        chars[i].style.width = `${chars[i].getBoundingClientRect().width}px`;
        chars[i].style.textAlign = "center";
        cur[i] = MIN_W;
      }
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onClick = (e: MouseEvent) => {
      wave = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const onResize = () => {
      window.clearTimeout(resizeT);
      resizeT = window.setTimeout(lockWidths, 150);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("resize", onResize);

    const loop = () => {
      // Read all centres first (batched) to avoid layout thrash, then write.
      const cx: number[] = [];
      const cy: number[] = [];
      for (let i = 0; i < chars.length; i++) {
        const r = chars[i].getBoundingClientRect();
        cx[i] = r.left + r.width / 2;
        cy[i] = r.top + r.height / 2;
      }

      let waveR = -1;
      let waveK = 0;
      if (wave) {
        const el = (performance.now() - wave.t) / 1000;
        waveR = el * 1100; // expansion speed px/s
        waveK = Math.max(0, 1 - el / 1.2); // fades over 1.2s
        if (waveK <= 0) wave = null;
      }

      for (let i = 0; i < chars.length; i++) {
        const d = Math.hypot(cx[i] - mouse.x, cy[i] - mouse.y);
        let target = MIN_W + (MAX_W - MIN_W) * Math.max(0, 1 - d / RADIUS);

        if (wave) {
          const dw = Math.hypot(cx[i] - wave.x, cy[i] - wave.y);
          const ring = Math.exp(-((dw - waveR) ** 2) / (2 * 75 * 75));
          target = Math.max(target, MIN_W + (MAX_W - MIN_W) * ring * waveK);
        }

        cur[i] += (target - cur[i]) * EASE;
        chars[i].style.fontVariationSettings = `'wght' ${cur[i].toFixed(0)}`;
      }
      raf = requestAnimationFrame(loop);
    };

    // Measure only once the variable font is actually loaded, else widths are
    // taken from the fallback font and the lock is wrong.
    const startup = () => {
      if (cancelled) return;
      lockWidths();
      raf = requestAnimationFrame(loop);
    };
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(startup);
    } else {
      startup();
    }

    return () => {
      cancelled = true;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeT);
      cancelAnimationFrame(raf);
    };
  }, [ready, reducedMotion, isTouch, lines]);

  const Tag = as as React.ElementType;
  let idx = 0;
  return (
    <Tag className={className} aria-label={lines.map((l) => l.text).join(". ")}>
      {lines.map((line, li) => {
        const words = line.text.split(" ");
        return (
          <span
            key={li}
            aria-hidden
            className={`hero-anim hero-reveal block ${nowrap ? "whitespace-nowrap" : ""} ${line.italic ? "italic" : ""} ${line.color ?? ""}`}
            style={{ animationDelay: line.delay }}
          >
            {words.map((word, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap align-baseline">
                {Array.from(word).map((ch, ci) => {
                  const myIdx = idx++;
                  return (
                    <span
                      key={ci}
                      ref={(el) => {
                        if (el) charsRef.current[myIdx] = el;
                      }}
                      className="inline-block align-baseline"
                      style={{ willChange: "font-variation-settings" }}
                    >
                      {ch}
                    </span>
                  );
                })}
                {wi < words.length - 1 ? " " : ""}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}
