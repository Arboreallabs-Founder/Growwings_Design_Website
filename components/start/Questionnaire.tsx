"use client";

import { useState } from "react";
import {
  SPRINT_INTEREST,
  PROMPTS,
  SUCCESS_OUTCOMES,
  STAGES,
  TIMELINES,
  CONTACT_METHODS,
} from "@/lib/content";

type FormState = {
  name: string;
  building: string;
  sprint: string;
  prompts: string[];
  outcomes: string[];
  stage: string;
  more: string;
  timeline: string;
  contact: string;
  email: string;
  phone: string;
  notes: string;
};

const EMPTY: FormState = {
  name: "",
  building: "",
  sprint: "",
  prompts: [],
  outcomes: [],
  stage: "",
  more: "",
  timeline: "",
  contact: "",
  email: "",
  phone: "",
  notes: "",
};

const STEPS = [
  { n: "01", title: "Current Position", hint: "Let's understand where you are today." },
  { n: "02", title: "Destination", hint: "Where are you trying to get to?" },
  { n: "03", title: "Launch Window", hint: "Let's figure out timing." },
];

export function Questionnaire() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(EMPTY);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof FormState, v: string) => setData((d) => ({ ...d, [k]: v }));

  const toggle = (k: "prompts" | "outcomes", v: string, max = 2) =>
    setData((d) => {
      const has = d[k].includes(v);
      if (has) return { ...d, [k]: d[k].filter((x) => x !== v) };
      if (d[k].length >= max) return d; // enforce "choose up to 2"
      return { ...d, [k]: [...d[k], v] };
    });

  const next = () => {
    setError("");
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = () => {
    if (!data.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      setError("A valid email is required so we can reach you.");
      return;
    }
    // Front-end only: in production this would POST to a CRM / email endpoint.
    setDone(true);
  };

  if (done) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-charcoal/8 bg-white p-8 text-center shadow-card md:p-16">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-teal/15 text-3xl text-teal">
          ✓
        </div>
        <h2 className="font-headline text-4xl font-bold md:text-5xl">
          Thank you, {data.name || "friend"}.
        </h2>
        <p className="mt-5 text-lg text-charcoal/70">
          We&apos;ve got the details for {data.building || "your project"}. We&apos;ll
          review and reach out via {data.contact || "email"} shortly. In the
          meantime, follow your curiosity.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress */}
      <div className="mb-12 grid grid-cols-3 gap-3">
        {STEPS.map((s, i) => (
          <button
            key={s.n}
            onClick={() => i < step && setStep(i)}
            data-cursor={i < step ? "link" : undefined}
            className={`border-t-2 pt-4 text-left transition-all duration-500 ${
              i === step
                ? "border-teal"
                : i < step
                  ? "border-charcoal/40"
                  : "border-charcoal/10"
            }`}
          >
            <span
              className={`font-headline text-sm italic ${
                i <= step ? "text-teal" : "text-charcoal/30"
              }`}
            >
              {s.n}
            </span>
            <p
              className={`text-xs font-bold sm:text-sm ${
                i <= step ? "text-charcoal" : "text-charcoal/35"
              }`}
            >
              {s.title}
            </p>
          </button>
        ))}
      </div>

      <p className="mb-8 font-headline text-2xl italic text-charcoal/60">
        {STEPS[step].hint}
      </p>

      {/* Step 1 */}
      {step === 0 && (
        <div className="space-y-8">
          <Text label="What's your name?" value={data.name} onChange={(v) => set("name", v)} placeholder="Jane Doe" />
          <Text
            label="What are you building?"
            value={data.building}
            onChange={(v) => set("building", v)}
            placeholder="Company / brand / project name"
          />
          <Group label="Which sprint are you most interested in?">
            <Pills options={SPRINT_INTEREST} selected={[data.sprint]} onToggle={(v) => set("sprint", v)} />
          </Group>
          <Group label="What's prompting this conversation?" sub="Choose up to 2.">
            <Pills options={PROMPTS} selected={data.prompts} onToggle={(v) => toggle("prompts", v)} />
          </Group>
        </div>
      )}

      {/* Step 2 */}
      {step === 1 && (
        <div className="space-y-8">
          <Group label="If this project went brilliantly, what would change?" sub="Choose up to 2.">
            <Pills options={SUCCESS_OUTCOMES} selected={data.outcomes} onToggle={(v) => toggle("outcomes", v)} />
          </Group>
          <Group label="What stage are you at right now?">
            <Pills options={STAGES} selected={[data.stage]} onToggle={(v) => set("stage", v)} />
          </Group>
          <Area
            label="Tell us a little more about what you're hoping to achieve."
            value={data.more}
            onChange={(v) => set("more", v)}
          />
        </div>
      )}

      {/* Step 3 */}
      {step === 2 && (
        <div className="space-y-8">
          <Group label="When would you like to begin?">
            <Pills options={TIMELINES} selected={[data.timeline]} onToggle={(v) => set("timeline", v)} />
          </Group>
          <Group label="How would you prefer we reach you?">
            <Pills options={CONTACT_METHODS} selected={[data.contact]} onToggle={(v) => set("contact", v)} />
          </Group>
          <Text label="Email address" required value={data.email} onChange={(v) => set("email", v)} placeholder="you@company.com" type="email" />
          <Text label="Phone number" value={data.phone} onChange={(v) => set("phone", v)} placeholder="Optional" />
          <Area label="Anything else you'd like us to know?" value={data.notes} onChange={(v) => set("notes", v)} />
        </div>
      )}

      {error && <p className="mt-6 text-sm font-bold text-terracotta">{error}</p>}

      {/* Nav */}
      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={back}
          disabled={step === 0}
          data-cursor={step === 0 ? undefined : "link"}
          className="text-sm font-bold text-charcoal/50 transition-colors hover:text-charcoal disabled:opacity-0"
        >
          ← Back
        </button>
        {step < STEPS.length - 1 ? (
          <button
            onClick={next}
            data-cursor="link"
            className="rounded-full bg-charcoal px-8 py-4 font-bold text-cream transition-colors duration-300 hover:bg-teal active:scale-95"
          >
            Continue
          </button>
        ) : (
          <button
            onClick={submit}
            data-cursor="link"
            className="rounded-full bg-terracotta px-8 py-4 font-bold text-white transition-colors duration-300 hover:bg-teal active:scale-95"
          >
            Start the Journey
          </button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------- field bits -------------------------------- */

function Group({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-4">
        <p className="font-headline text-xl text-charcoal">{label}</p>
        {sub && <p className="text-sm text-charcoal/45">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

function Pills({
  options,
  selected,
  onToggle,
}: {
  options: readonly string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {options.map((o) => {
        const active = selected.includes(o);
        return (
          <button
            key={o}
            onClick={() => onToggle(o)}
            data-cursor="link"
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
              active
                ? "border-teal bg-teal text-white"
                : "border-charcoal/15 text-charcoal/70 hover:border-charcoal/40"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Text({
  label,
  value,
  onChange,
  placeholder,
  required,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-3 block font-headline text-xl text-charcoal">
        {label} {required && <span className="text-terracotta">*</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border-b-2 border-charcoal/15 bg-transparent py-3 text-lg text-charcoal outline-none transition-colors duration-300 placeholder:text-charcoal/30 focus:border-teal"
      />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-3 block font-headline text-xl text-charcoal">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full rounded-2xl border-2 border-charcoal/15 bg-transparent p-4 text-lg text-charcoal outline-none transition-colors duration-300 placeholder:text-charcoal/30 focus:border-teal"
      />
    </label>
  );
}
