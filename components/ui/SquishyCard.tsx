"use client";

import { motion } from "framer-motion";

const EASE = { duration: 1, ease: "backInOut" } as const;

/**
 * Branded "squishy card": on hover the card scales slightly and an organic blob
 * (a circle + ellipse) behind the content morphs/squishes. Pass the base colour
 * via `className` (e.g. "bg-teal") and the blob colour via `blobColor`. Content
 * should be light (cream) for contrast against the base + blob.
 */
export function SquishyCard({
  className = "",
  blobColor = "#2E2E2E",
  children,
}: {
  className?: string;
  blobColor?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover="hover"
      transition={EASE}
      variants={{ hover: { scale: 1.03 } }}
      className={`relative h-full overflow-hidden rounded-[24px] ${className}`}
    >
      <motion.svg
        aria-hidden
        viewBox="0 0 320 384"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        variants={{ hover: { scale: 1.5 } }}
        transition={EASE}
      >
        <motion.circle
          cx="160.5"
          cy="114.5"
          r="101.5"
          fill={blobColor}
          variants={{ hover: { scaleY: 0.5, y: -25 } }}
          transition={{ ...EASE, delay: 0.2 }}
        />
        <motion.ellipse
          cx="160.5"
          cy="265.5"
          rx="101.5"
          ry="43.5"
          fill={blobColor}
          variants={{ hover: { scaleY: 2.25, y: -25 } }}
          transition={{ ...EASE, delay: 0.2 }}
        />
      </motion.svg>
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}
