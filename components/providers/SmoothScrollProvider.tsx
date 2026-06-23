"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { initPointer } from "@/lib/pointer";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

/**
 * Site-wide smooth scrolling (Lenis) wired into GSAP's ticker so every
 * ScrollTrigger-driven parallax/reveal stays perfectly in sync with the eased
 * scroll position. Reduced-motion users get native scrolling.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const { reducedMotion, ready } = useEnvironment();

  useEffect(() => {
    initPointer();
    if (!ready) return;

    if (reducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Recalculate trigger positions once fonts/images settle.
    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 300);
    window.addEventListener("load", refresh);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
    };
  }, [reducedMotion, ready]);

  return <>{children}</>;
}
