// Central site content + navigation, sourced from the brand + content docs.

export const SITE = {
  name: "Grow Wings",
  studio: "STUDIO",
  domain: "studio.growwings.in",
  email: "hello@growwings.in",
  tagline: "Serious thinking, playful design.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Sprints", href: "/sprints" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
] as const;

export const SPRINTS = [
  {
    id: "brand",
    index: "01",
    name: "Brand",
    title: "Find your voice before you amplify it.",
    blurb:
      "For businesses that know they're good, but struggle to explain why people should care. Positioning, messaging, identity systems, and narrative development.",
    href: "/sprints/brand",
  },
  {
    id: "website",
    index: "02",
    name: "Website",
    title: "Turn curiosity into conversations.",
    blurb:
      "For brands that have outgrown their digital home. Strategy, content, design, and development that work together to create an experience, not just a website.",
    href: "/sprints/website",
  },
  {
    id: "content",
    index: "03",
    name: "Content",
    title: "Show up consistently without sounding repetitive.",
    blurb:
      "For founders and teams with valuable ideas that deserve a wider audience. Thought leadership, content systems, newsletters, and storytelling frameworks.",
    href: "/sprints/content",
  },
  {
    id: "growth",
    index: "04",
    name: "Growth",
    title: "Get your work in front of the right people.",
    blurb:
      "For businesses looking to turn attention into momentum. Campaigns, launches, experiments, and growth initiatives designed around real business goals.",
    href: "/sprints/growth",
  },
] as const;

export const CASE_FILES = [
  { id: "kathha", name: "Kathha Pictures", category: "Logo & Branding" },
  { id: "kllctrs", name: "KLLCTRS", category: "Logo & Website" },
  { id: "diet-decoded", name: "Diet Decoded", category: "Content" },
  { id: "didi", name: "Didi", category: "Logo & Branding" },
] as const;

export const PROCESS = [
  {
    index: "01",
    title: "Understand",
    body: "Understand the challenge. We listen first, look closer, and ask better questions before we design anything.",
  },
  {
    index: "02",
    title: "Design",
    body: "Design the solution. Where thinking becomes visual — we prototype rapidly, balancing strategy and craft.",
  },
  {
    index: "03",
    title: "Build",
    body: "Build and refine. Simple in theory, relentlessly thoughtful in execution. We ship and keep sharpening.",
  },
] as const;
