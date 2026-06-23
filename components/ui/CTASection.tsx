import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal, Parallax } from "@/components/ui/Parallax";
import { RevealText } from "@/components/ui/RevealText";

type CTASectionProps = {
  heading: string;
  body?: string;
  buttonLabel?: string;
  buttonHref?: string;
  watermark?: string;
};

/** Charcoal full-bleed closing CTA panel, reused across pages. */
export function CTASection({
  heading,
  body,
  buttonLabel = "Start Your Project",
  buttonHref = "/start",
  watermark = "GW",
}: CTASectionProps) {
  return (
    <section className="px-6 pb-24 pt-16 md:px-8 md:pb-32 md:pt-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-charcoal px-8 py-24 text-center text-cream md:px-16 md:py-32">
        <Parallax
          speed={0.3}
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
        >
          <span className="font-headline text-[30vw] italic leading-none text-cream/[0.03]">
            {watermark}
          </span>
        </Parallax>
        <div className="relative">
          <RevealText
            as="h2"
            text={heading}
            className="mx-auto max-w-3xl font-headline text-4xl font-bold leading-tight md:text-6xl"
            stagger={0.05}
          />
          {body && (
            <Reveal className="mx-auto mt-8 max-w-xl text-lg text-cream/70">
              {body}
            </Reveal>
          )}
          <Reveal className="mt-12">
            <MagneticButton href={buttonHref} variant="accent" className="px-10 py-5 text-lg">
              {buttonLabel}
            </MagneticButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
