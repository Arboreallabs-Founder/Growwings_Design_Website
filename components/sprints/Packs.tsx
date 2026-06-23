"use client";

import { motion } from "framer-motion";
import { PACKS } from "@/lib/content";
import { Reveal } from "@/components/ui/Parallax";
import { RevealText } from "@/components/ui/RevealText";
import { SquishyCard } from "@/components/ui/SquishyCard";

// Brand-appropriate base colour per pack: Launch = Teal (clarity / foundation),
// Booster = Terracotta (energy / growth). Blob is Charcoal for depth.
const TONES = ["bg-teal", "bg-terracotta"];

export function Packs() {
  return (
    <section className="bg-cream-deep px-6 py-16 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-teal">
            Ready-to-go combinations
          </p>
          <RevealText
            as="h2"
            text="Not sure where to start?"
            className="font-headline text-4xl font-normal tracking-[-0.03em] md:text-5xl"
          />
          <Reveal className="mt-4 text-lg text-charcoal/65">
            We&apos;ve bundled our most common sprint combinations into ready-to-go
            packs.
          </Reveal>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {PACKS.map((pack, i) => (
            <Reveal key={pack.id} delay={i * 0.1}>
              <SquishyCard className={`text-cream ${TONES[i % TONES.length]}`}>
                <div className="flex h-full flex-col p-9 md:p-11">
                  <div className="mb-6 flex items-center gap-3">
                    {pack.includes.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-cream/35 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cream/90"
                      >
                        {s.replace(" Sprint", "")}
                      </span>
                    ))}
                  </div>

                  <motion.h3
                    variants={{ hover: { scale: 1.04 } }}
                    transition={{ duration: 1, ease: "backInOut" }}
                    className="origin-left font-headline text-3xl font-normal tracking-[-0.02em] md:text-4xl"
                  >
                    {pack.name}
                  </motion.h3>
                  <p className="mt-2 text-lg italic text-cream/70">{pack.tagline}</p>

                  <div className="mt-8">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cream/60">
                      Perfect for
                    </p>
                    <ul className="space-y-2">
                      {pack.perfectFor.map((p) => (
                        <li key={p} className="flex items-start gap-3 text-cream/85">
                          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-cream/70" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-auto border-t border-cream/20 pt-6 font-headline text-xl italic text-cream/90">
                    {pack.outcome}
                  </p>
                </div>
              </SquishyCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
