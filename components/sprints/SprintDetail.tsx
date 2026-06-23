import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/ui/Parallax";
import { RevealText } from "@/components/ui/RevealText";
import type { SprintDetail as SprintDetailType } from "@/lib/content";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-teal">
      {children}
    </p>
  );
}

export function SprintDetail({ sprint }: { sprint: SprintDetailType }) {
  return (
    <>
      <PageHero
        eyebrow={sprint.name}
        title={sprint.goal}
        body={sprint.overview}
        cta={{ label: "Start this sprint", href: "/start" }}
        secondaryCta={{ label: "All sprints", href: "/sprints" }}
        watermark={sprint.name.replace(" Sprint", "")}
      />

      {/* Fundamental questions (Brand) */}
      {sprint.questions && (
        <section className="bg-charcoal px-6 py-24 text-cream md:px-8 md:py-32">
          <div className="mx-auto max-w-5xl">
            <Eyebrow>The questions worth answering</Eyebrow>
            <div className="grid gap-6 md:grid-cols-2">
              {sprint.questions.map((q, i) => (
                <Reveal key={q} delay={i * 0.06}>
                  <p className="flex items-baseline gap-4 font-headline text-2xl italic md:text-3xl">
                    <span className="text-teal">0{i + 1}</span>
                    {q}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Symptoms */}
      {sprint.symptoms && (
        <section className="px-6 py-16 md:px-8 md:py-28">
          <div className="mx-auto max-w-5xl">
            <Eyebrow>You might recognise this</Eyebrow>
            <RevealText
              as="h2"
              text="Common symptoms"
              className="mb-10 font-headline text-4xl font-bold md:text-5xl"
            />
            <ul className="grid gap-4 md:grid-cols-2">
              {sprint.symptoms.map((s, i) => (
                <Reveal key={s} delay={(i % 2) * 0.05}>
                  <li className="flex items-start gap-4 rounded-2xl border border-charcoal/8 bg-white p-5 text-lg text-charcoal/80 shadow-card">
                    <span className="mt-1 text-terracotta" aria-hidden>
                      ✕
                    </span>
                    {s}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* What we do + deliverables */}
      <section className="bg-cream-deep px-6 py-16 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[0.9fr_1.4fr] md:gap-20">
          <div>
            {sprint.whatWeDo && (
              <>
                <Eyebrow>{sprint.whatWeDo.label}</Eyebrow>
                <ul className="space-y-3">
                  {sprint.whatWeDo.items.map((w) => (
                    <li key={w} className="font-headline text-2xl md:text-3xl">
                      {w}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div>
            <Eyebrow>Deliverables</Eyebrow>
            <div className="grid gap-3 sm:grid-cols-2">
              {sprint.deliverables.map((d, i) => (
                <Reveal key={d} delay={(i % 2) * 0.04}>
                  <div className="flex items-center gap-3 rounded-xl border border-charcoal/8 bg-white px-5 py-4 font-semibold text-charcoal/80 shadow-card">
                    <span className="text-teal" aria-hidden>
                      →
                    </span>
                    {d}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes + ideal for */}
      {(sprint.outcomes || sprint.idealFor) && (
        <section className="px-6 py-16 md:px-8 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:gap-20">
            {sprint.outcomes && (
              <div>
                <Eyebrow>Outcomes</Eyebrow>
                <ul className="space-y-4">
                  {sprint.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-xl text-charcoal/80">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-teal" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {sprint.idealFor && (
              <div>
                <Eyebrow>Ideal for</Eyebrow>
                <div className="flex flex-wrap gap-3">
                  {sprint.idealFor.map((p) => (
                    <span
                      key={p}
                      className="rounded-full border border-charcoal/15 px-5 py-2.5 font-semibold text-charcoal/75"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <CTASection heading={sprint.cta} watermark={sprint.name.replace(" Sprint", "")} />
    </>
  );
}
