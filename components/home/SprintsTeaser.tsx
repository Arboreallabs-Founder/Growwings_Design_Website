import { SPRINTS } from "@/lib/site";
import { SprintStack } from "@/components/sprints/SprintStack";

export function SprintsTeaser() {
  return (
    <section id="sprints" className="border-t border-charcoal/10">
      <SprintStack
        intro={
          <>
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-coral md:text-base">
              How can we help?
            </p>
            <h2 className="font-body text-6xl font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-charcoal md:text-8xl lg:text-9xl">
              Build Your Own <span className="text-teal">Growth</span> Engine
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-xl text-charcoal/60 md:text-2xl">
              Four focused sprints. Start with one, add the next when you&apos;re
              ready.
            </p>
          </>
        }
        items={SPRINTS.map((s) => ({
          index: s.index,
          name: s.name,
          title: s.title,
          body: s.blurb,
          href: s.href,
        }))}
      />
    </section>
  );
}
