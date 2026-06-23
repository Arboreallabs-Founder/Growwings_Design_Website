import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SprintScroller } from "@/components/sprints/SprintScroller";
import { Packs } from "@/components/sprints/Packs";
import { Accordion } from "@/components/ui/Accordion";
import { CTASection } from "@/components/ui/CTASection";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Parallax";
import { FAQS, SPRINT_DETAILS } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqLd, itemListLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Sprints",
  description:
    "Focused, time-bound projects designed to solve one problem at a time. Brand, Website, Content and Growth sprints.",
  alternates: { canonical: "/sprints" },
};

const sprintList = Object.values(SPRINT_DETAILS).map((s) => ({
  name: s.name,
  path: `/sprints/${s.id}`,
}));

export default function SprintsPage() {
  return (
    <>
      <JsonLd
        data={[
          itemListLd("Grow Wings Sprints", sprintList),
          faqLd(FAQS),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Sprints", path: "/sprints" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Sprints"
        title="Explore what works. Build what sticks."
        subtitle="Most businesses don't need more ideas. They need a faster way to test them."
        body="Our sprints are focused, time-bound projects designed to solve one problem at a time. Start with one sprint. Add the next when you're ready."
        cta={{ label: "Start Your Project", href: "/start" }}
        watermark="sprints"
        accent="coral"
      />

      <SprintScroller />
      <Packs />

      {/* FAQ */}
      <section className="px-6 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_2fr] md:gap-16">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-teal">
              Good to know
            </p>
            <RevealText
              as="h2"
              text="Frequently asked questions"
              className="font-headline text-4xl font-bold leading-tight md:text-5xl"
            />
          </div>
          <Reveal>
            <Accordion items={FAQS} />
          </Reveal>
        </div>
      </section>

      <CTASection
        heading="Tell us where you're stuck."
        body="Every business is different. We'll help you figure out which sprint gets you there fastest."
        buttonLabel="Get Buildin'"
        watermark="Go"
      />
    </>
  );
}
