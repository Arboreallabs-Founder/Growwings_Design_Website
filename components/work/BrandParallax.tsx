"use client";

import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEnvironment } from "@/lib/hooks/useEnvironment";

export type ParallaxItem = {
  title: string;
  category: string;
  href: string;
  swatch: string; // tailwind bg-* class for the placeholder block
  image?: string; // optional real thumbnail (e.g. "/work/kathha.jpg")
};

function cycle<T>(arr: T[], n: number): T[] {
  if (!arr.length) return [];
  return Array.from({ length: n }, (_, i) => arr[i % arr.length]);
}

/**
 * Branded adaptation of the Aceternity HeroParallax: three rows of cards that
 * rotate/fade in and translate horizontally (alternating direction) with spring
 * physics as you scroll. Re-skinned to the Grow Wings palette (cream/charcoal),
 * cards use a brand colour block until a real `image` is supplied. On touch /
 * reduced-motion it degrades to a simple branded grid.
 */
export function BrandParallax({
  items,
  header,
  heightClass = "h-[200vh]",
}: {
  items: ParallaxItem[];
  header?: React.ReactNode;
  heightClass?: string;
}) {
  const { isTouch, reducedMotion, ready } = useEnvironment();

  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };
  const translateX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1000]), springConfig);
  const translateXReverse = useSpring(useTransform(scrollYProgress, [0, 1], [0, -1000]), springConfig);
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.2], [15, 0]), springConfig);
  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [0.2, 1]), springConfig);
  const rotateZ = useSpring(useTransform(scrollYProgress, [0, 0.2], [20, 0]), springConfig);
  const translateY = useSpring(useTransform(scrollYProgress, [0, 0.2], [-120, 40]), springConfig);

  const filled = cycle(items, 15);
  const firstRow = filled.slice(0, 5);
  const secondRow = filled.slice(5, 10);
  const thirdRow = filled.slice(10, 15);

  // Mobile / reduced-motion: simple branded grid (no 3D, no heavy transforms).
  if (ready && (isTouch || reducedMotion)) {
    return (
      <div>
        {header && <div className="mx-auto max-w-7xl px-6 md:px-8">{header}</div>}
        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 md:px-8">
          {items.map((it, i) => (
            <GridCard key={i} item={it} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`relative ${heightClass} overflow-hidden antialiased [perspective:1000px] [transform-style:preserve-3d]`}
    >
      {header && (
        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-12 md:px-8 md:py-16">
          {header}
        </div>
      )}
      <motion.div style={{ rotateX, rotateZ, translateY, opacity }} className="pb-[14vh]">
        <motion.div className="mb-8 flex flex-row-reverse space-x-reverse space-x-8 md:space-x-12">
          {firstRow.map((it, i) => (
            <ProjectCard key={i} item={it} translate={translateX} />
          ))}
        </motion.div>
        <motion.div className="mb-8 flex flex-row space-x-8 md:space-x-12">
          {secondRow.map((it, i) => (
            <ProjectCard key={i} item={it} translate={translateXReverse} />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-8 md:space-x-12">
          {thirdRow.map((it, i) => (
            <ProjectCard key={i} item={it} translate={translateX} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function ProjectCard({ item, translate }: { item: ParallaxItem; translate: MotionValue<number> }) {
  return (
    <motion.div
      style={{ x: translate }}
      whileHover={{ y: -20 }}
      className="group/card relative h-72 w-[20rem] shrink-0 sm:h-80 sm:w-[24rem] md:h-[22rem] md:w-[30rem]"
    >
      <Link
        href={item.href}
        data-cursor="view"
        className={`relative block h-full w-full overflow-hidden rounded-[24px] border border-charcoal/8 shadow-card ${item.swatch}`}
      >
        {/* Image reveals on hover (fades + settles in over the colour) */}
        <div className="absolute inset-0 scale-105 opacity-0 transition-all duration-500 ease-smooth group-hover/card:scale-100 group-hover/card:opacity-100">
          {item.image ? (
            <Image src={item.image} alt={item.title} fill sizes="480px" className="object-cover" />
          ) : (
            <div className={`h-full w-full ${item.swatch}`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
        </div>

        {/* Centred name (default) — fades out on hover */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center transition-opacity duration-300 group-hover/card:opacity-0">
          <h3 className="font-headline text-3xl font-normal tracking-[-0.02em] text-cream md:text-4xl">
            {item.title}
          </h3>
        </div>

        {/* Bottom-left name + category over the revealed image (fades in on hover) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col p-6 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100">
          <h3 className="font-headline text-2xl font-normal text-cream">{item.title}</h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-widest text-cream/75">
            {item.category}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

function GridCard({ item }: { item: ParallaxItem }) {
  // Touch: no hover, so show the image directly with a name label.
  return (
    <Link href={item.href} data-cursor="view" className="group block">
      <div className={`relative aspect-[4/3] overflow-hidden rounded-[24px] border border-charcoal/8 ${item.swatch}`}>
        {item.image && (
          <Image src={item.image} alt={item.title} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col p-5">
          <h3 className="font-headline text-2xl font-normal text-cream">{item.title}</h3>
          <p className="mt-1 text-xs font-bold uppercase tracking-widest text-cream/75">
            {item.category}
          </p>
        </div>
      </div>
    </Link>
  );
}
