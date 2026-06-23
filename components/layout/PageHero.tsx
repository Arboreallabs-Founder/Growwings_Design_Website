import { InteractiveHeadline } from "@/components/home/InteractiveHeadline";
import { Reveal, Parallax } from "@/components/ui/Parallax";
import { MagneticButton } from "@/components/ui/MagneticButton";

type Accent = "teal" | "coral";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  body?: string;
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  watermark?: string;
  /** Per-page accent for the eyebrow + watermark, so pages feel distinct. */
  accent?: Accent;
};

// Full literal class strings so Tailwind's JIT keeps them in the build.
const ACCENTS: Record<Accent, { eyebrow: string; watermark: string }> = {
  teal: { eyebrow: "text-teal", watermark: "text-teal/[0.06]" },
  coral: { eyebrow: "text-coral", watermark: "text-coral/[0.08]" },
};

/** Reusable hero for inner pages — consistent rhythm, kinetic title, parallax watermark. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  body,
  cta,
  secondaryCta,
  watermark,
  accent = "teal",
}: PageHeroProps) {
  const tone = ACCENTS[accent];
  return (
    <section className="relative overflow-hidden px-6 pb-14 pt-28 md:px-8 md:pb-28 md:pt-52">
      {watermark && (
        <Parallax speed={0.2} className="pointer-events-none absolute -right-6 top-28 select-none md:top-32">
          <span className={`font-headline text-[24vw] italic leading-none ${tone.watermark}`}>
            {watermark}
          </span>
        </Parallax>
      )}
      <div className="relative mx-auto max-w-5xl">
        <p className={`mb-6 text-xs font-bold uppercase tracking-[0.3em] ${tone.eyebrow}`}>
          {eyebrow}
        </p>
        <InteractiveHeadline
          as="h1"
          lines={[{ text: title }]}
          className="max-w-4xl font-headline text-[clamp(2rem,7vw,6rem)] font-medium leading-[1.05] tracking-tight md:leading-[1.0]"
        />
        {subtitle && (
          <Reveal className="mt-8 max-w-2xl text-xl font-light leading-relaxed text-charcoal/75 md:text-2xl">
            {subtitle}
          </Reveal>
        )}
        {body && (
          <Reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/65">
            {body}
          </Reveal>
        )}
        {(cta || secondaryCta) && (
          <Reveal className="mt-12 flex flex-col gap-4 sm:flex-row">
            {cta && (
              <MagneticButton href={cta.href} variant="solid">
                {cta.label}
              </MagneticButton>
            )}
            {secondaryCta && (
              <MagneticButton href={secondaryCta.href} variant="outline">
                {secondaryCta.label}
              </MagneticButton>
            )}
          </Reveal>
        )}
      </div>
    </section>
  );
}
