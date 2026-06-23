import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CASE_FILE_DETAILS } from "@/lib/content";
import { InteractiveHeadline } from "@/components/home/InteractiveHeadline";
import { Reveal, Parallax } from "@/components/ui/Parallax";
import { TiltCard } from "@/components/ui/TiltCard";
import { CTASection } from "@/components/ui/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { creativeWorkLd, breadcrumbLd } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(CASE_FILE_DETAILS).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const file = CASE_FILE_DETAILS[params.slug];
  return {
    title: file ? file.name : "Case File",
    description: file?.situation,
    alternates: { canonical: `/work/${params.slug}` },
  };
}

export default function CaseFilePage({ params }: { params: { slug: string } }) {
  const file = CASE_FILE_DETAILS[params.slug];
  if (!file) notFound();

  const related = Object.values(CASE_FILE_DETAILS).filter((f) => f.slug !== file.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          creativeWorkLd({
            name: file.name,
            description: file.situation,
            path: `/work/${file.slug}`,
            category: file.category,
          }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: file.name, path: `/work/${file.slug}` },
          ]),
        ]}
      />
      {/* Hero */}
      <section className="px-6 pb-12 pt-28 md:px-8 md:pb-16 md:pt-48">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/work"
            data-cursor="link"
            className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-charcoal/60 transition-colors hover:text-teal"
          >
            <span aria-hidden>←</span> All work
          </Link>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-teal">
            {file.category} · {file.year}
          </p>
          <InteractiveHeadline
            as="h1"
            lines={[{ text: file.name }]}
            className="font-headline text-[clamp(2.2rem,9vw,7rem)] font-normal leading-[0.95] tracking-[-0.02em]"
          />
          <Reveal className="mt-8 flex flex-wrap gap-2.5">
            {file.services.map((s) => (
              <span
                key={s}
                className="rounded-full border border-charcoal/15 px-4 py-2 text-sm font-semibold text-charcoal/70"
              >
                {s}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Hero image */}
      <section className="px-6 md:px-8">
        <Parallax speed={0.1} className="mx-auto max-w-7xl">
          <div
            className={`flex aspect-[16/9] overflow-hidden items-center justify-center rounded-[2rem] bg-gradient-to-br ${file.swatch}`}
          >
            {file.image ? (
              <img src={file.image} alt={file.name} className="h-full w-full object-cover" />
            ) : (
              <span className="font-headline text-[16vw] font-black text-white/15 md:text-[10vw]">
                {file.name.charAt(0)}
              </span>
            )}
          </div>
        </Parallax>
      </section>

      {/* Situation + Challenge */}
      <section className="px-6 py-16 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-teal">
              The Situation
            </p>
            <p className="font-headline text-2xl leading-snug md:text-3xl">
              {file.situation}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-terracotta">
              The Challenge
            </p>
            <p className="font-headline text-2xl leading-snug md:text-3xl">
              {file.challenge}
            </p>
          </Reveal>
        </div>
      </section>

      {/* What we built */}
      <section className="bg-charcoal px-6 py-24 text-cream md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="mb-10 text-xs font-bold uppercase tracking-[0.3em] text-teal">
            What We Built
          </p>
          <ul className="space-y-6">
            {file.built.map((b, i) => (
              <Reveal key={b} delay={i * 0.06}>
                <li className="flex items-baseline gap-6 border-b border-cream/10 pb-6 font-headline text-2xl md:text-4xl">
                  <span className="text-teal">0{i + 1}</span>
                  <span className="font-light">{b}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Results */}
      <section className="px-6 py-16 md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="mb-12 text-xs font-bold uppercase tracking-[0.3em] text-teal">
            Results
          </p>
          <div className="grid gap-8 sm:grid-cols-3">
            {file.results.map((r, i) => (
              <Reveal key={r.label} delay={i * 0.08}>
                <div className="text-center md:text-left">
                  <p className="font-headline text-6xl font-black text-teal md:text-7xl">
                    {r.metric}
                  </p>
                  <p className="mt-2 text-charcoal/65">{r.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-cream-deep px-6 py-16 md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 font-headline text-3xl font-bold md:text-4xl">
            Related Projects
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/work/${r.slug}`} className="block">
                <TiltCard max={8} className="cursor-pointer">
                  <div className="overflow-hidden rounded-2xl">
                    <div className={`flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${r.swatch}`}>
                      {r.image ? (
                        <img src={r.image} alt={r.name} className="h-full w-full object-cover" />
                      ) : (
                        <span className="font-headline text-6xl font-black text-white/20">
                          {r.name.charAt(0)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="pt-4">
                    <h3 className="font-headline text-xl font-bold">{r.name}</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-charcoal/45">
                      {r.category}
                    </p>
                  </div>
                </TiltCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection heading="Let's write your case file next." />
    </>
  );
}
