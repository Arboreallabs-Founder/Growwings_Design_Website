import { RevealText } from "@/components/ui/RevealText";
import { Reveal, Parallax } from "@/components/ui/Parallax";

export function FounderNotes() {
  return (
    <section className="relative overflow-hidden px-6 py-20 md:px-8 md:py-48">
      <Parallax speed={0.25} className="pointer-events-none absolute right-6 top-16 select-none">
        <span className="font-headline text-[17vw] italic leading-none text-coral/[0.09]">
          breathe
        </span>
      </Parallax>

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="mx-auto mb-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-coral/40 bg-coral/10 font-headline text-3xl italic text-coral">
            &ldquo;
          </span>
        </Reveal>
        <RevealText
          as="h2"
          text="Ideas need space to breathe. The best insights often hide in plain sight."
          className="font-headline text-3xl font-medium italic leading-tight tracking-[-0.02em] text-charcoal md:text-5xl md:leading-[1.2]"
          accentWords={[4]}
          accentColor="text-teal"
          stagger={0.05}
        />
        <Reveal className="mt-10">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-charcoal/40">
            — Founder Notes
          </p>
        </Reveal>
      </div>
    </section>
  );
}
