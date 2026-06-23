# Agent Changelog

This document tracks the changes made by the Antigravity Agent and Claude in the `Grow Wings Website` project.

## Antigravity Agent Changes

- **Case Studies Images (2026-06-22)**:
  - Generated four high-quality, aesthetic placeholder thumbnails for case studies: `Kathha Pictures`, `KLLCTRS`, `Diet Decoded`, and `Didi`.
  - Added the generated thumbnails to `public/work/` as `.png` files.
  - Updated `lib/content.ts` to attach the `image` reference to the `CASE_FILE_DETAILS` array.
  - Updated `app/work/[slug]/page.tsx` to conditionally render the actual image if available instead of the fallback background color and initial letter on individual case study pages (for both the hero section and the related projects section).
  - Updated `components/home/CaseFiles.tsx` to consume `CASE_FILE_DETAILS` so that the thumbnails show up on the homepage's `BrandParallax` component.
  - Improved the `href` routing for the case studies on the homepage to point to the respective `/work/[slug]` route instead of the generic `/work` route.

## Claude Changes

> Build session — scaffolded the site from scratch and iterated on visual
> systems, interactions, SEO, mobile, and signature scroll effects.

- **Project scaffold & shared interaction systems (2026-06-22)**:
  - Created the Next.js 14 (App Router) + TypeScript + Tailwind project: `package.json`,
    `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `tailwind.config.ts`,
    `app/globals.css` (brand tokens, grain, reduced-motion, hero keyframes).
  - Fonts via `next/font` in `app/layout.tsx` — **Playfair Display (variable)** +
    **Nunito**.
  - Smooth scroll (`lenis`) wired into GSAP `ScrollTrigger`
    (`components/providers/SmoothScrollProvider.tsx`, `lib/gsap.ts`).
  - Built reusable systems: custom physics cursor (`components/cursor/CustomCursor.tsx`),
    WebGL particle field (`components/three/ParticleField.tsx`, R3F), shared pointer
    store (`lib/pointer.ts`), `MagneticButton`, `TiltCard`, `Parallax`/`Reveal`,
    `RevealText`, and `lib/hooks/useEnvironment.ts` (touch / reduced-motion gating).

- **Pages & content (2026-06-22)**:
  - Home sections in `components/home/*` (Hero, WhyWeExist, SprintsTeaser,
    CaseFiles, HowWeWork, FounderNotes, StartCTA) and `app/page.tsx`.
  - Routed pages: `app/sprints` (+ `[slug]` detail), `app/work` (+ `[slug]` detail),
    `app/about`, `app/start` (3-step questionnaire), shared `PageHero`/`PagePlaceholder`,
    `SiteHeader`/`SiteFooter`, `WhatsAppFloat`. Content in `lib/site.ts`, `lib/content.ts`.

- **SEO / AEO / GEO (2026-06-22)**: `lib/seo.ts` + `components/seo/JsonLd.tsx`;
  enriched metadata + per-page canonicals; `app/robots.ts`, `app/sitemap.ts`,
  `app/manifest.ts`; JSON-LD (Organization/WebSite/Service/FAQPage/Breadcrumb/
  CreativeWork/ContactPage); `public/llms.txt`. Cropped logo + `app/icon.png` /
  `app/apple-icon.png`.

- **DESIGN.md light adaptation — homepage (2026-06-22)**: particle **constellation**
  hero (`components/home/HeroConstellation.tsx`), ultra-thin "etched" Playfair display
  type, hairline borders + 24px geometry + single teal accent, flat surfaces (removed
  shadows/gradients); added `teal`/`outlineAccent` `MagneticButton` variants.

- **Interactive variable-weight headline (2026-06-22)**:
  `components/home/InteractiveHeadline.tsx` — cursor-proximity font-weight (spring) +
  click "shockwave"; per-glyph width-locked so hover never re-wraps lines. Used on the
  home hero and all page titles (`PageHero`, `PagePlaceholder`, work/start headings).

- **Mobile optimization (2026-06-22)**: desktop-preserving responsive pass (base/`sm`
  only); full-screen **circular-reveal** mobile menu in `SiteHeader.tsx`; `.hover-only`
  utility hides cursor-only hints on touch.

- **Pinned horizontal Sprints scroll (2026-06-22)**:
  `components/sprints/HorizontalScroll.tsx` + `SprintCard.tsx` — GSAP-pinned
  scroll-jack on desktop, native swipe-snap on touch. Wired into `SprintsTeaser`
  (home) and `SprintScroller` (Sprints page).

- **Branded 3D parallax — Work + home Case Files (2026-06-22)**:
  `components/work/BrandParallax.tsx` (framer-motion adaptation of Aceternity
  HeroParallax, re-skinned to brand, image-ready via `image?`, grid fallback on
  touch). Made it the Work-page hero; converted the Work filter section
  (`components/work/WorkGrid.tsx`) to a **list view with tags**. Installed
  `framer-motion`.

- **Fixes (2026-06-22)**: removed `html { overflow-x }` that broke `position:sticky`/
  pinning; mobile menu transparency/full-screen; CTA panel top-spacing
  (`CTASection`, `StartCTA`).

- **Card visibility + squishy Packs (2026-06-22)**: added `shadow-card`/`shadow-card-lg`
  tokens; gave floating cards a white surface + soft shadow so they separate from the
  cream background (`HowWeWork`, `SprintDetail`, `Questionnaire`). Branded "squishy
  card" (`components/ui/SquishyCard.tsx`, framer-motion morphing charcoal blob + hover
  scale) applied to the **Ready-to-go Packs** (`components/sprints/Packs.tsx`):
  **Launch = Teal** (clarity/foundation), **Booster = Terracotta** (energy/growth),
  cream content.

- **Blank → hover-reveal cards — Work + home Case Files (2026-06-22)**: reworked the
  `BrandParallax` `ProjectCard` (`components/work/BrandParallax.tsx`) so cards are
  **blank by default** (white surface + faint centred "View" hint) and the project
  **image + title/category reveal on hover** (fade + scale). Mobile grid still shows
  images directly. Fixed a **clipping bug** where always-visible bottom titles were
  cut off at the parallax section edges as cards scrolled (removed the persistent
  title; it now appears only with the image on hover).

> Note: the Antigravity agent's case-study images integrate cleanly — `CASE_FILES`
> mapping was superseded by `CASE_FILE_DETAILS` (with `image`) in
> `components/home/CaseFiles.tsx`; `BrandParallax` already renders `image` when present.
