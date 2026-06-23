import Link from "next/link";
import { CASE_FILE_DETAILS } from "@/lib/content";
import { Reveal } from "@/components/ui/Parallax";
import { RevealText } from "@/components/ui/RevealText";
import { BrandParallax, type ParallaxItem } from "@/components/work/BrandParallax";

const SWATCHES = ["bg-teal", "bg-terracotta", "bg-copper"];
const ITEMS: ParallaxItem[] = Object.values(CASE_FILE_DETAILS).map((f, i) => ({
  title: f.name,
  category: f.category,
  href: `/work/${f.slug}`,
  swatch: SWATCHES[i % SWATCHES.length],
  image: f.image,
}));

export function CaseFiles() {
  return (
    <section id="case-files" className="border-t border-charcoal/10 pt-16 md:pt-24">
      <BrandParallax
        items={ITEMS}
        heightClass="h-[150vh]"
        header={
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-teal">
                Proof Beats Promises
              </p>
              <RevealText
                as="h2"
                text="Case Files"
                className="font-headline text-4xl font-normal tracking-[-0.03em] md:text-6xl"
              />
              <Reveal className="mt-4 max-w-md text-lg italic text-charcoal/55">
                A collection of projects, experiments, observations, and lessons
                from the field.
              </Reveal>
            </div>
            <Link
              href="/work"
              data-cursor="link"
              className="group inline-flex items-center gap-2 self-start border-b border-teal pb-1 font-bold text-teal md:self-auto"
            >
              View Full Archive
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
          </div>
        }
      />
    </section>
  );
}
