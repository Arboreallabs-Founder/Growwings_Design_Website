import type { Metadata } from "next";
import { Questionnaire } from "@/components/start/Questionnaire";
import { InteractiveHeadline } from "@/components/home/InteractiveHeadline";
import { Reveal } from "@/components/ui/Parallax";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLd, pageUrl, ORG } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Start Your Project",
  description:
    "Tell us what you're building, where you're stuck, and what success looks like. We'll take it from there.",
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Start Your Project — Grow Wings Studio",
    url: pageUrl("/start"),
    description:
      "Tell us what you're building, where you're stuck, and what success looks like.",
    mainEntity: { "@type": "Organization", name: ORG.name, email: ORG.email },
  };
  return (
    <>
      <JsonLd
        data={[
          contactLd,
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Start Your Project", path: "/start" },
          ]),
        ]}
      />
      <section className="relative px-6 pb-14 pt-28 text-center md:px-8 md:pb-16 md:pt-52">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-teal">
          Start Your Project · A Conversation
        </p>
        <InteractiveHeadline
          as="h1"
          lines={[{ text: "Let's Build Something Worth Remembering." }]}
          className="mx-auto max-w-4xl font-headline text-[clamp(2rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.02em]"
        />
        <Reveal className="mx-auto mt-8 max-w-2xl text-lg text-charcoal/70 md:text-xl">
          Tell us what you&apos;re building, where you&apos;re stuck, and what
          success looks like. We&apos;ll take it from there — or just ping us on
          WhatsApp and we&apos;ll pick it up from there.
        </Reveal>
      </section>

      <section className="px-6 pb-20 md:px-8 md:pb-32">
        <Questionnaire />
      </section>
    </>
  );
}
