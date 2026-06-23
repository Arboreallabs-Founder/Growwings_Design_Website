// Page-level content for the inner pages, sourced from Website-Content.md and
// Brand-Colors-and-Type.md. Kept separate from site.ts (nav/shared) to stay tidy.

/* ---------------------------------- Sprints --------------------------------- */

export type SprintDetail = {
  id: string;
  name: string;
  goal: string;
  overview: string;
  questions?: string[];
  symptoms?: string[];
  whatWeDo?: { label: string; items: string[] };
  deliverables: string[];
  outcomes?: string[];
  idealFor?: string[];
  cta: string;
};

export const SPRINT_DETAILS: Record<string, SprintDetail> = {
  brand: {
    id: "brand",
    name: "Brand Sprint",
    goal: "For founders who need clarity before growth.",
    overview:
      "Many businesses jump straight into logos, colors, and websites before answering the fundamental questions. Without those answers, every marketing decision becomes harder.",
    questions: [
      "Who are we?",
      "Who are we for?",
      "Why should anyone care?",
      "How are we different?",
    ],
    symptoms: [
      "Your offerings keep changing",
      "Different people describe your business differently",
      "Growth feels inconsistent",
      "You struggle to explain your value",
      "Your brand feels disconnected",
    ],
    whatWeDo: {
      label: "We help define",
      items: ["Positioning", "Audience", "Messaging", "Brand Personality", "Visual Direction"],
    },
    deliverables: [
      "Brand Discovery Workshop",
      "Positioning Statement",
      "Audience Definition",
      "Messaging Framework",
      "Brand Voice Guide",
      "Visual Identity Direction",
      "Logo & Identity System",
      "Brand Guidelines",
    ],
    outcomes: [
      "Clearer communication",
      "Faster marketing decisions",
      "Stronger differentiation",
      "Consistent brand experience",
      "Greater confidence",
    ],
    idealFor: ["New businesses", "Rebrands", "New offers", "Growing companies"],
    cta: "Build a brand people remember.",
  },
  website: {
    id: "website",
    name: "Website Sprint",
    goal: "For founders who need a website that works as hard as they do.",
    overview:
      "Most websites are digital brochures. They look good but fail to explain, persuade, and convert. Visitors leave without understanding the value of the business.",
    symptoms: [
      "Website feels outdated",
      "You avoid sharing it",
      "Clients ask questions already answered online",
      "Expertise isn't visible",
      "Growth depends entirely on referrals",
    ],
    whatWeDo: {
      label: "We design and build",
      items: ["Founder Websites", "Portfolio Websites", "Business Websites", "Landing Pages"],
    },
    deliverables: [
      "Website Strategy",
      "Information Architecture",
      "Copy Direction",
      "Wireframes",
      "Design System",
      "Website Development",
      "Mobile Optimization",
      "Basic SEO Setup",
    ],
    outcomes: [
      "Better first impressions",
      "Better lead quality",
      "Clear communication",
      "Increased credibility",
      "Scalable online presence",
    ],
    idealFor: ["Consultants", "Coaches", "Creators", "Service Businesses", "Small Teams"],
    cta: "Your website should be your hardest-working asset.",
  },
  content: {
    id: "content",
    name: "Content Sprint",
    goal: "For founders who want visibility without content burnout.",
    overview:
      "Most content creation fails because there is no system behind it. People post inconsistently. Ideas run out. The audience becomes confused. Content becomes exhausting.",
    symptoms: [
      "Unsure what to post",
      "Posting feels random",
      "Content lacks direction",
      "Expertise isn't visible",
      "Content isn't generating opportunities",
    ],
    whatWeDo: {
      label: "What we do",
      items: ["We build sustainable content systems around your expertise."],
    },
    deliverables: [
      "Content Audit",
      "Content Strategy",
      "Content Pillars",
      "Thought Leadership Framework",
      "Content Calendar",
      "Repurposing Framework",
      "Platform Recommendations",
    ],
    outcomes: [
      "Consistent visibility",
      "Stronger authority",
      "Better engagement",
      "More inbound opportunities",
      "Less overwhelm",
    ],
    idealFor: ["Founders", "Consultants", "Coaches", "Creators", "Subject Matter Experts"],
    cta: "Stop creating content randomly.",
  },
  growth: {
    id: "growth",
    name: "Growth Sprint",
    goal: "For businesses looking to turn attention into momentum.",
    overview:
      "Once the foundations are in place, we focus on reach, conversion and momentum — getting your work in front of the right people and building a clearer path from attention to action.",
    whatWeDo: {
      label: "What we work on",
      items: [
        "Ad creatives",
        "Landing pages",
        "Marketing assets",
        "Lead magnets",
        "WhatsApp journeys",
        "CRM & automation setups",
        "Conversion optimisation",
      ],
    },
    deliverables: [
      "Ad creatives",
      "Landing pages",
      "Marketing assets",
      "Lead magnets",
      "WhatsApp journeys",
      "CRM & automation setups",
      "Conversion optimisation",
    ],
    outcomes: [
      "More visibility",
      "Stronger engagement",
      "Better conversion opportunities",
      "A clearer path from attention to action",
    ],
    idealFor: ["Businesses with foundations in place", "Founders building visibility", "Teams generating leads"],
    cta: "Turn attention into momentum.",
  },
};

// The vertical scroller on the Sprints page (one entry per primary sprint).
export const SPRINT_SCROLLER = [
  {
    id: "brand",
    index: "01",
    name: "Brand Sprint",
    headline: "Find your voice before you amplify it.",
    body: "For businesses that know what they do, but struggle to explain why people should care.",
    workOn: ["Brand positioning", "Messaging framework", "Brand story", "Visual direction", "Tone of voice", "Content pillars"],
    outcome: "A brand people understand, remember and trust.",
  },
  {
    id: "website",
    index: "02",
    name: "Website Sprint",
    headline: "Turn curiosity into conversations.",
    body: "Your website should do more than look good. It should help people understand your value and take action.",
    workOn: ["Website strategy", "Information architecture", "Copywriting", "Design", "Development", "Conversion journeys"],
    outcome: "A website that works as your best salesperson.",
  },
  {
    id: "content",
    index: "03",
    name: "Content Sprint",
    headline: "Show up consistently without sounding repetitive.",
    body: "We help turn expertise, products and ideas into content people actually want to engage with.",
    workOn: ["Content strategy", "Social media content", "Founder-led content", "Blogs & newsletters", "Campaign concepts", "Content systems"],
    outcome: "A repeatable content engine built around your business.",
  },
  {
    id: "growth",
    index: "04",
    name: "Growth Sprint",
    headline: "Get your work in front of the right people.",
    body: "Once the foundations are in place, we focus on reach, conversion and momentum.",
    workOn: ["Ad creatives", "Landing pages", "Marketing assets", "Lead magnets", "WhatsApp journeys", "CRM & automation", "Conversion optimisation"],
    outcome: "A clearer path from attention to action.",
  },
] as const;

export const PACKS = [
  {
    id: "launch",
    name: "Launch Pack",
    tagline: "For businesses building their foundation.",
    includes: ["Brand Sprint", "Website Sprint"],
    perfectFor: ["New businesses", "Product launches", "Repositioning"],
    outcome: "A complete brand and digital presence ready for the market.",
  },
  {
    id: "booster",
    name: "Booster Pack",
    tagline: "For businesses ready to grow.",
    includes: ["Content Sprint", "Growth Sprint"],
    perfectFor: ["Businesses with an existing website", "Founders building visibility", "Teams generating leads"],
    outcome: "More visibility, stronger engagement and better conversion opportunities.",
  },
] as const;

export const FAQS = [
  {
    q: "Do I need all four sprints?",
    a: "Not at all. Most clients start with one sprint and build from there.",
  },
  {
    q: "How long does a sprint take?",
    a: "Most sprints are designed to be completed within a focused timeline, depending on scope and complexity.",
  },
  {
    q: "Can I customise a sprint?",
    a: "Absolutely. The sprint structure gives us a starting point, but every project is tailored to your goals.",
  },
  {
    q: "Which sprint should I start with?",
    a: "If you're unclear about your positioning, start with Brand. If people can't find or understand your business online, start with Website. If visibility is the challenge, Content or Growth may be the better fit.",
  },
  {
    q: "Do you offer retainers?",
    a: "Yes, but only after we've established what works. Sprints help us build the right foundation before moving into ongoing support.",
  },
] as const;

/* ----------------------------------- Work ----------------------------------- */

export type CaseFileDetail = {
  slug: string;
  name: string;
  category: string;
  services: string[];
  year: string;
  situation: string;
  challenge: string;
  built: string[];
  results: { metric: string; label: string }[];
  swatch: string;
  /** Optional real thumbnail, e.g. "/work/kathha.jpg" (drop files in public/work/). */
  image?: string;
};

export const CASE_FILE_DETAILS: Record<string, CaseFileDetail> = {
  kathha: {
    slug: "kathha",
    name: "Kathha Pictures",
    category: "Logo & Branding",
    services: ["Positioning", "Identity System", "Brand Guidelines"],
    year: "2025",
    situation:
      "A film production house with a strong creative instinct but an identity that didn't match the calibre of its storytelling.",
    challenge:
      "Translate a cinematic, narrative-first sensibility into a brand system that felt as crafted as the films themselves.",
    built: [
      "A flexible wordmark and motif rooted in frame and light",
      "An editorial type system for titles and credits",
      "A guideline set the team could actually use",
    ],
    results: [
      { metric: "1", label: "Cohesive identity system" },
      { metric: "8", label: "Brand applications shipped" },
      { metric: "100%", label: "In-house adoption" },
    ],
    swatch: "from-teal/80 to-charcoal",
    image: "/work/kathha.png",
  },
  kllctrs: {
    slug: "kllctrs",
    name: "KLLCTRS",
    category: "Logo & Website",
    services: ["Identity", "Website Strategy", "Design & Build"],
    year: "2025",
    situation:
      "A collector-first commerce brand that had outgrown its original digital home.",
    challenge:
      "Build a brand and site that felt premium and playful at once — an experience, not just a storefront.",
    built: [
      "A confident wordmark and visual language",
      "A conversion-aware site architecture",
      "A responsive, motion-rich front end",
    ],
    results: [
      { metric: "2x", label: "Time on site" },
      { metric: "1", label: "Unified brand + web system" },
      { metric: "↑", label: "Qualified enquiries" },
    ],
    swatch: "from-terracotta/80 to-copper",
    image: "/work/kllctrs.png",
  },
  "diet-decoded": {
    slug: "diet-decoded",
    name: "Diet Decoded",
    category: "Content",
    services: ["Content Strategy", "Content System", "Templates"],
    year: "2025",
    situation:
      "A nutrition expert with valuable ideas but no system to share them consistently.",
    challenge:
      "Turn deep expertise into content people actually want to engage with — without burnout.",
    built: [
      "Clear content pillars and a thought-leadership framework",
      "A repeatable calendar and repurposing system",
      "A flexible visual template kit",
    ],
    results: [
      { metric: "4", label: "Content pillars" },
      { metric: "12wk", label: "Calendar runway" },
      { metric: "↑", label: "Consistent visibility" },
    ],
    swatch: "from-copper/70 to-charcoal",
    image: "/work/diet-decoded.png",
  },
  didi: {
    slug: "didi",
    name: "Didi",
    category: "Logo & Branding",
    services: ["Positioning", "Identity System", "Guidelines"],
    year: "2024",
    situation:
      "A human, service-led brand that needed warmth and clarity in equal measure.",
    challenge:
      "Find a center of gravity for the story and build outward with precision and care.",
    built: [
      "A friendly, distinctive wordmark",
      "A warm, accessible palette and type system",
      "Practical brand guidelines",
    ],
    results: [
      { metric: "1", label: "Clear brand center" },
      { metric: "6", label: "Core applications" },
      { metric: "100%", label: "Team confidence" },
    ],
    swatch: "from-charcoal to-teal/70",
    image: "/work/didi.png",
  },
};

export const WORK_FILTERS = ["All", "Branding", "Website", "Content"] as const;

/* ----------------------------------- About ---------------------------------- */

export const ABOUT_PILLARS = [
  { title: "Observe", body: "We look closely." },
  { title: "Question", body: "We go deeper." },
  { title: "Discover", body: "We find what matters." },
  { title: "Create", body: "We design with purpose." },
  { title: "Grow", body: "We help people grow." },
] as const;

export const BRAND_ATTRIBUTES = ["Bold", "Thoughtful", "Playful", "Design-Oriented", "Human"] as const;

export const KEY_PHRASES = [
  "Complexity made human.",
  "Not just answers. Better questions.",
  "Ideas need space to breathe.",
  "Design for participation, not just attention.",
  "Follow curiosity.",
  "The best insights often hide in plain sight.",
] as const;

/* ------------------------------ Start (form) -------------------------------- */

export const SPRINT_INTEREST = ["Brand", "Website", "Content", "Growth", "Not sure yet"] as const;

export const PROMPTS = [
  "We're launching something new",
  "Our brand feels unclear",
  "Our website needs work",
  "Content isn't driving results",
  "We need more visibility",
  "We need more leads",
  "We've outgrown our current setup",
  "Something else",
] as const;

export const SUCCESS_OUTCOMES = [
  "More enquiries",
  "Better brand perception",
  "A website we're proud to share",
  "Consistent content output",
  "More qualified leads",
  "Higher conversions",
  "Stronger market positioning",
  "Greater clarity and focus",
] as const;

export const STAGES = [
  "Just exploring",
  "Comparing options",
  "Ready to start soon",
  "Looking for a long-term partner",
] as const;

export const TIMELINES = ["ASAP", "Within 30 days", "This quarter", "Just exploring for now"] as const;

export const CONTACT_METHODS = ["Email", "Phone", "WhatsApp"] as const;
