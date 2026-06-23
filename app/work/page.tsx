import type { Metadata } from "next";
import { WorkGrid } from "@/components/work/WorkGrid";
import { BrandParallax, type ParallaxItem } from "@/components/work/BrandParallax";
import { InteractiveHeadline } from "@/components/home/InteractiveHeadline";
import { CTASection } from "@/components/ui/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { itemListLd, breadcrumbLd } from "@/lib/seo";
import { CASE_FILE_DETAILS } from "@/lib/content";

const SWATCHES = ["bg-teal", "bg-terracotta", "bg-copper"];
const PARALLAX_ITEMS: ParallaxItem[] = Object.values(CASE_FILE_DETAILS).map((c, i) => ({
  title: c.name,
  category: c.category,
  href: `/work/${c.slug}`,
  swatch: SWATCHES[i % SWATCHES.length],
  image: c.image,
}));

export const metadata: Metadata = {
  title: "Work",
  description:
    "A collection of projects, experiments, observations, and lessons from the field. Proof beats promises.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          itemListLd(
            "Grow Wings Case Files",
            Object.values(CASE_FILE_DETAILS).map((c) => ({
              name: c.name,
              path: `/work/${c.slug}`,
            }))
          ),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
        ]}
      />
      <BrandParallax
        items={PARALLAX_ITEMS}
        header={
          <div className="max-w-5xl pt-16 md:pt-24">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-coral">
              Case Files · Proof Beats Promises
            </p>
            <InteractiveHeadline
              as="h1"
              lines={[{ text: "Interact with our work." }]}
              className="max-w-4xl font-headline text-[clamp(2rem,7vw,6rem)] font-medium leading-[1.05] tracking-tight md:leading-[1.0]"
            />
            <p className="mt-6 max-w-2xl text-xl font-light leading-relaxed text-charcoal/75 md:text-2xl">
              A collection of projects, experiments, observations, and lessons
              from the field.
            </p>
          </div>
        }
      />

      <WorkGrid />
      <CTASection
        heading="Your project could be the next one here."
        body="Tell us what you're building. We'll help you figure out the fastest path to something worth remembering."
      />
    </>
  );
}
