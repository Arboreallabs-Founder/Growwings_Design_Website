import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/ui/CTASection";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal, Parallax } from "@/components/ui/Parallax";
import { ABOUT_PILLARS, BRAND_ATTRIBUTES, KEY_PHRASES } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About",
  description:
    "Curious by nature. Thoughtful by design. We listen first, look closer, and ask better questions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About · Journey With Us"
        title="Curious by nature. Thoughtful by design."
        subtitle="We listen first, look closer, ask better questions and design experiences that help people learn, participate and grow."
        watermark="us"
      />

      {/* Manifesto */}
      <section className="px-6 py-16 md:px-8 md:py-32">
        <div className="mx-auto max-w-4xl">
          <RevealText
            as="h2"
            text="Because while business is serious, the experience of engaging with a brand doesn't have to be."
            className="font-headline text-3xl font-medium italic leading-snug md:text-5xl md:leading-[1.2]"
            stagger={0.04}
          />
          <Reveal className="mt-10 space-y-6 text-lg leading-relaxed text-charcoal/70 md:text-xl">
            <p>
              We&apos;re drawn to projects that sit at the intersection of
              substance and creativity — the founder with deep expertise but an
              unclear story, the business that has outgrown its original brand,
              the organisation trying to communicate complex ideas simply.
            </p>
            <p>
              Thoughtfulness and delight can coexist. Strategy and creativity can
              coexist. Serious thinking and playful design can coexist. That&apos;s
              the kind of work we want to put into the world.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The way we think (emotional pillars) */}
      <section className="bg-charcoal px-6 py-24 text-cream md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-12 text-xs font-bold uppercase tracking-[0.3em] text-teal">
            The way we think
          </p>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-cream/10 bg-cream/10 md:grid-cols-5">
            {ABOUT_PILLARS.map((p, i) => (
              <div
                key={p.title}
                className="group bg-charcoal p-8 transition-colors duration-500 hover:bg-charcoal-deep"
              >
                <span className="font-headline text-4xl font-bold italic text-coral/60">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-headline text-2xl font-bold text-teal">
                  {p.title}
                </h3>
                <p className="mt-2 text-cream/70">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand attributes */}
      <section className="px-6 py-16 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-10 text-xs font-bold uppercase tracking-[0.3em] text-teal">
            How we show up
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {BRAND_ATTRIBUTES.map((a, i) => (
              <span key={a} className="font-headline text-4xl font-bold md:text-6xl">
                {a}
                {i < BRAND_ATTRIBUTES.length - 1 && (
                  <span className="px-3 text-coral">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Key phrases marquee */}
      <section className="overflow-hidden border-y border-charcoal/10 py-12">
        <Parallax speed={0.3} className="whitespace-nowrap">
          <div className="flex gap-8">
            {[...KEY_PHRASES, ...KEY_PHRASES].map((phrase, i) => (
              <span
                key={i}
                className="font-headline text-2xl italic text-charcoal/35 md:text-4xl"
              >
                {phrase}
                <span className="px-8 text-teal">✺</span>
              </span>
            ))}
          </div>
        </Parallax>
      </section>

      <CTASection
        heading="Let's follow the curiosity together."
        body="Tell us what you're building, where you're stuck, and what success looks like."
        watermark="GW"
      />
    </>
  );
}
