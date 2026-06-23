"use client";

import dynamic from "next/dynamic";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

// Three.js only on the client, and only once we know the environment.
const ParticleField = dynamic(
  () => import("./ParticleField").then((m) => m.ParticleField),
  { ssr: false }
);

/**
 * Decides whether the WebGL particle backdrop runs and at what density:
 * full on desktop, lighter on touch, off for reduced-motion users.
 */
export function SiteBackground() {
  const { isTouch, reducedMotion, ready } = useEnvironment();
  if (!ready || reducedMotion) return null;
  return <ParticleField count={isTouch ? 240 : 520} />;
}
