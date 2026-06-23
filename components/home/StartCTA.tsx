import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal, Parallax } from "@/components/ui/Parallax";
import { RevealText } from "@/components/ui/RevealText";

export function StartCTA() {
  return (
    <section className="px-6 pb-20 pt-16 md:px-8 md:pb-32 md:pt-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[24px] bg-charcoal px-6 py-16 text-center text-cream md:px-16 md:py-32">
        <Parallax speed={0.3} className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
          <span className="font-headline text-[30vw] italic leading-none text-pop/[0.06]">
            GW
          </span>
        </Parallax>

        <div className="relative">
          <RevealText
            as="h2"
            text="Let's Build Something Worth Remembering."
            className="mx-auto max-w-3xl font-headline text-4xl font-medium leading-tight tracking-[-0.03em] md:text-7xl"
            stagger={0.05}
            accentWords={[4]}
            accentColor="text-pop"
          />
          <Reveal className="mx-auto mt-8 max-w-xl text-lg text-cream/70">
            Tell us what you&apos;re building, where you&apos;re stuck, and what
            success looks like. We&apos;ll take it from there.
          </Reveal>
          <Reveal className="mt-12">
            <MagneticButton href="/start" variant="teal" className="px-10 py-5 text-lg">
              Start Your Project
            </MagneticButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
