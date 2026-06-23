import { PROCESS } from "@/lib/site";
import { Reveal } from "@/components/ui/Parallax";
import { RevealText } from "@/components/ui/RevealText";

export function HowWeWork() {
  return (
    <section id="how-we-work" className="px-6 pb-16 pt-8 md:px-8 md:pb-40 md:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-coral">
            How We Work
          </p>
          <RevealText
            as="h2"
            text="Thoughtful. Collaborative. Practical."
            className="font-headline text-4xl font-medium tracking-[-0.03em] md:text-6xl"
            accentWords={[2]}
            accentColor="text-teal"
          />
          <Reveal className="mx-auto mt-6 max-w-xl text-lg text-charcoal/60">
            We don&apos;t disappear for six weeks and return with a 200-slide deck.
            Every project moves through three simple stages.
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-[24px] border border-charcoal/8 bg-charcoal/10 shadow-card md:grid-cols-3">
          {PROCESS.map((step, i) => (
            <Reveal key={step.index} delay={i * 0.1}>
              <div className="group h-full bg-white p-10 transition-colors duration-500 hover:bg-cream/60">
                <span className="font-headline text-7xl font-bold italic text-coral/30 transition-colors duration-500 group-hover:text-coral">
                  {step.index}
                </span>
                <h3 className="mb-3 mt-3 font-headline text-2xl font-medium">
                  {step.title}
                </h3>
                <p className="leading-relaxed text-charcoal/65">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
