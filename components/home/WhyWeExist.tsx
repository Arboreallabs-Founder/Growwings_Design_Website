import { RevealText } from "@/components/ui/RevealText";
import { Reveal, Parallax } from "@/components/ui/Parallax";

export function WhyWeExist() {
  return (
    <section
      id="why"
      className="relative overflow-hidden border-t border-charcoal/10 px-6 py-20 md:px-8 md:py-48"
    >
      <Parallax speed={0.2} className="pointer-events-none absolute -left-10 top-10 select-none">
        <span className="font-headline text-[20vw] italic leading-none text-coral/[0.09]">
          why
        </span>
      </Parallax>

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="mb-10 text-xs font-bold uppercase tracking-[0.3em] text-teal">
          Why We Exist
        </p>

        <RevealText
          as="h2"
          text="Thoughtfulness and delight can coexist. Strategy and creativity can coexist. Serious thinking and playful design can coexist."
          className="font-headline text-3xl font-medium italic leading-snug tracking-[-0.02em] text-charcoal md:text-5xl md:leading-[1.15]"
          stagger={0.04}
          accentWords={[13, 14]}
          accentColor="text-teal"
        />

        <div className="mx-auto my-12 h-1 w-24 rounded-full bg-coral" />

        <Reveal className="space-y-6 text-lg font-light leading-relaxed text-charcoal/70 md:text-xl">
          <p>
            We&apos;re drawn to projects that sit at the intersection of substance
            and creativity. The founder with deep expertise but an unclear story.
            The growing business that has outgrown its original brand. The
            organisation trying to communicate complex ideas in a simple,
            engaging way.
          </p>
          <p>
            Those are the problems we enjoy solving. Because while business is
            serious, the experience of engaging with a brand doesn&apos;t have to
            be. That&apos;s the kind of work we want to put into the world.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
