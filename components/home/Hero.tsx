import { InteractiveHeadline } from "@/components/home/InteractiveHeadline";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1200px] items-center px-6 md:px-8">
        <div className="w-full">
          <p
            className="hero-anim hero-fade mb-7 text-xs font-bold uppercase tracking-[0.28em] text-teal"
            style={{ animationDelay: "0.1s" }}
          >
            Brand · Web · Content · Growth
          </p>

          {/* Etched display type whose weight responds to the cursor. */}
          <InteractiveHeadline
            nowrap
            className="font-headline text-[9vw] font-normal leading-[0.95] tracking-[-0.035em] text-charcoal md:text-[clamp(2rem,8vw,6.5rem)]"
            lines={[
              { text: "Serious thinking.", delay: "0.22s" },
              {
                text: "Playful design.",
                italic: true,
                delay: "0.38s",
                color: "text-coral",
              },
            ]}
          />

          <p
            className="hover-only hero-anim hero-fade mt-4 text-xs uppercase tracking-[0.2em] text-charcoal/35"
            style={{ animationDelay: "0.55s" }}
          >
            Move your cursor across the words — click to send a shockwave.
          </p>

          <p
            className="hero-anim hero-fade mt-8 max-w-[52ch] text-lg font-medium leading-relaxed text-charcoal/75"
            style={{ animationDelay: "0.7s" }}
          >
            We are the enemy of ambiguity. We help ambitious brands clarify what
            they do, why it matters, and how to communicate it — through spaces
            people genuinely enjoy exploring.
          </p>

          <div
            className="hero-anim hero-fade mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: "0.85s" }}
          >
            <MagneticButton href="/start" variant="teal">
              Start a project
            </MagneticButton>
            <MagneticButton href="/work" variant="outlineAccent">
              Explore our work
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-charcoal/40">
          Scroll
        </span>
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-charcoal/20">
          <span className="mt-2 h-1.5 w-1.5 animate-scroll-hint rounded-full bg-teal" />
        </span>
      </div>
    </section>
  );
}
