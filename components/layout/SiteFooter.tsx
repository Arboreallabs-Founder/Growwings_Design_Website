import Link from "next/link";
import { SITE, NAV_LINKS, SPRINTS } from "@/lib/site";
import { Parallax } from "@/components/ui/Parallax";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-charcoal px-6 pb-12 pt-24 text-cream md:px-8">
      <Parallax speed={0.12} className="pointer-events-none absolute -right-20 -top-24 select-none">
        <span className="font-headline text-[24vw] leading-none text-cream/[0.04] md:text-[16vw]">
          Grow
        </span>
      </Parallax>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-cream/10 pb-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-headline text-3xl">
              {SITE.name} <span className="text-teal">Studio</span>
            </p>
            <p className="mt-4 max-w-xs text-cream/60">
              Curious by nature. Thoughtful by design. {SITE.tagline}
            </p>
          </div>

          <FooterCol title="Navigate">
            {NAV_LINKS.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
            <FooterLink href="/start">Start Your Project</FooterLink>
          </FooterCol>

          <FooterCol title="Sprints">
            {SPRINTS.map((s) => (
              <FooterLink key={s.id} href={s.href}>
                {s.name} Sprint
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Connect">
            <FooterLink href={`mailto:${SITE.email}`}>{SITE.email}</FooterLink>
            <FooterLink href="#">Instagram</FooterLink>
            <FooterLink href="#">LinkedIn</FooterLink>
          </FooterCol>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm text-cream/50 md:flex-row">
          <p>© {new Date().getFullYear()} Grow Wings Studio. Thoughtful by design.</p>
          <p>{SITE.domain}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-teal">
        {title}
      </h4>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        data-cursor="link"
        className="text-cream/70 transition-colors duration-300 hover:text-teal"
      >
        {children}
      </Link>
    </li>
  );
}
