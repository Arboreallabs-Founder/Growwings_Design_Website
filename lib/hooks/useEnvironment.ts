"use client";

import { useEffect, useState } from "react";

/**
 * Detects coarse pointers (touch) and reduced-motion preference so heavy
 * mouse-tracking effects can be disabled gracefully on phones/tablets and for
 * users who ask for less motion.
 */
export function useEnvironment() {
  const [env, setEnv] = useState({
    isTouch: false,
    reducedMotion: false,
    ready: false,
  });

  useEffect(() => {
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () =>
      setEnv({
        isTouch: touchQuery.matches,
        reducedMotion: motionQuery.matches,
        ready: true,
      });

    update();
    touchQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    return () => {
      touchQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
    };
  }, []);

  return env;
}
