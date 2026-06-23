// Central SEO/AEO/GEO configuration and structured-data (JSON-LD) builders.
// SEO  = classic search engines (Google/Bing) — metadata, sitemap, robots.
// AEO  = answer engines / rich results — FAQPage, Service, Speakable schema.
// GEO  = generative engines (ChatGPT/Perplexity/AI Overviews) — clean entities,
//        knowsAbout, sameAs, and an llms.txt summary.

export const BASE_URL = "https://studio.growwings.in";

export const ORG = {
  name: "Grow Wings Studio",
  legalName: "Grow Wings Studio",
  url: BASE_URL,
  logo: `${BASE_URL}/icon.png`,
  email: "hello@growwings.in",
  slogan: "Serious thinking, playful design.",
  description:
    "Grow Wings Studio is a brand and digital design studio that helps ambitious brands clarify what they do, why it matters, and how to communicate it — through Brand, Website, Content and Growth sprints.",
  sameAs: [
    "https://www.instagram.com/growwings",
    "https://www.linkedin.com/company/growwings",
  ],
  knowsAbout: [
    "Brand strategy",
    "Brand identity",
    "Positioning",
    "Messaging",
    "Website design",
    "Web development",
    "Content strategy",
    "Thought leadership",
    "Growth marketing",
    "Conversion optimisation",
  ],
  keywords: [
    "brand studio",
    "design studio",
    "brand strategy",
    "website design",
    "content strategy",
    "growth marketing",
    "brand sprint",
    "website sprint",
    "Grow Wings Studio",
  ],
} as const;

export function pageUrl(path = "/") {
  return path === "/" ? BASE_URL : `${BASE_URL}${path}`;
}

/* ------------------------------- JSON-LD builders ------------------------------ */

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${BASE_URL}/#organization`,
    name: ORG.name,
    legalName: ORG.legalName,
    url: ORG.url,
    logo: ORG.logo,
    image: ORG.logo,
    email: ORG.email,
    slogan: ORG.slogan,
    description: ORG.description,
    knowsAbout: ORG.knowsAbout,
    sameAs: ORG.sameAs,
    areaServed: { "@type": "Place", name: "Worldwide" },
    priceRange: "$$",
    makesOffer: [
      offerLd("Brand Sprint", "Branding & positioning", "/sprints/brand"),
      offerLd("Website Sprint", "Website strategy, design & development", "/sprints/website"),
      offerLd("Content Sprint", "Content strategy & systems", "/sprints/content"),
      offerLd("Growth Sprint", "Campaigns, conversion & growth", "/sprints/growth"),
    ],
  };
}

function offerLd(name: string, desc: string, path: string) {
  return {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name,
      description: desc,
      url: pageUrl(path),
    },
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: ORG.name,
    description: ORG.description,
    inLanguage: "en",
    publisher: { "@id": `${BASE_URL}/#organization` },
  };
}

export function serviceLd(opts: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  offers?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: pageUrl(opts.path),
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: { "@type": "Place", name: "Worldwide" },
    ...(opts.offers
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${opts.name} deliverables`,
            itemListElement: opts.offers.map((o) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: o },
            })),
          },
        }
      : {}),
  };
}

export function faqLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: pageUrl(t.path),
    })),
  };
}

export function creativeWorkLd(opts: {
  name: string;
  description: string;
  path: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: opts.name,
    description: opts.description,
    url: pageUrl(opts.path),
    genre: opts.category,
    creator: { "@id": `${BASE_URL}/#organization` },
  };
}

export function itemListLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: pageUrl(it.path),
    })),
  };
}
