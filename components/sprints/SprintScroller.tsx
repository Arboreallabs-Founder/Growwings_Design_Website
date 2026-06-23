import { SPRINT_SCROLLER } from "@/lib/content";
import { SprintStack } from "@/components/sprints/SprintStack";

export function SprintScroller() {
  return (
    <section className="border-t border-charcoal/10">
      <SprintStack
        intro={
          <>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-teal">
              Four focused sprints
            </p>
            <h2 className="font-headline text-4xl font-normal leading-tight tracking-[-0.03em] md:text-6xl">
              One problem at a time.
            </h2>
            <p className="mx-auto mt-5 max-w-sm text-lg text-charcoal/60">
              Each sprint is built to deliver momentum — not endless meetings.
              Start with one, add the next when you&apos;re ready.
            </p>
          </>
        }
        items={SPRINT_SCROLLER.map((s) => ({
          index: s.index,
          name: s.name.replace(" Sprint", ""),
          title: s.headline,
          body: s.body,
          href: `/sprints/${s.id}`,
          workOn: s.workOn,
          outcome: s.outcome,
        }))}
      />
    </section>
  );
}
