import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Parallax";
import { InteractiveHeadline } from "@/components/home/InteractiveHeadline";

type PagePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

/**
 * Intentional, on-brand holding page for routes that exist in the site map but
 * are built in a later pass. Keeps the multi-page shell navigable.
 */
export function PagePlaceholder({ eyebrow, title, description }: PagePlaceholderProps) {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 py-24 text-center md:px-8 md:py-40">
      <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-teal">
        {eyebrow}
      </p>
      <InteractiveHeadline
        as="h1"
        lines={[{ text: title }]}
        className="max-w-4xl font-headline text-4xl font-normal leading-[1.05] tracking-tight md:text-8xl md:leading-[1.02]"
      />
      <Reveal className="mt-8 max-w-xl text-lg text-charcoal/65 md:text-xl">
        {description}
      </Reveal>
      <Reveal className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
        <MagneticButton href="/start" variant="solid">
          Start Your Project
        </MagneticButton>
        <MagneticButton href="/" variant="outline">
          Back Home
        </MagneticButton>
      </Reveal>
      <Reveal className="mt-16">
        <span className="rounded-full border border-charcoal/15 px-5 py-2 text-xs font-bold uppercase tracking-widest text-charcoal/50">
          Full page in progress
        </span>
      </Reveal>
    </section>
  );
}
