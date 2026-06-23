"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

// Origin of the circular reveal ≈ centre of the hamburger button (top-right).
const REVEAL_ORIGIN = "calc(100% - 2.75rem) 2.75rem";
const CLIP_CLOSED = `circle(0% at ${REVEAL_ORIGIN})`;
const CLIP_OPEN = `circle(150% at ${REVEAL_ORIGIN})`;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 z-[100] w-full transition-all duration-500 ease-smooth ${
          !open && scrolled
            ? "bg-cream/80 py-3 shadow-[0_8px_30px_rgba(46,46,46,0.06)] backdrop-blur-md"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-8">
          <Link href="/" data-cursor="link" className="relative z-[2] flex items-center" aria-label="Grow Wings Studio home">
            <Image
              src="/logo.png"
              alt="Grow Wings Studio"
              width={779}
              height={324}
              priority
              className="h-11 w-auto object-contain md:h-14"
            />
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-cursor="link"
                  className={`group relative text-sm font-bold tracking-wide transition-colors duration-300 ${
                    active ? "text-teal" : "text-charcoal hover:text-teal"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-teal transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <MagneticButton href="/start" variant="solid" className="px-6 py-3 text-sm">
              Start Your Project
            </MagneticButton>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[2] flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span className={`h-0.5 w-6 bg-charcoal transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-6 bg-charcoal transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-charcoal transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu — circular reveal that spreads from the hamburger */}
      <div
        aria-hidden={!open}
        className="fixed inset-0 z-[95] bg-cream md:hidden"
        style={{
          clipPath: open ? CLIP_OPEN : CLIP_CLOSED,
          WebkitClipPath: open ? CLIP_OPEN : CLIP_CLOSED,
          transition: "clip-path 0.6s cubic-bezier(0.83, 0, 0.17, 1)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <nav className="flex h-full flex-col justify-center gap-1 px-8">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`border-b border-charcoal/10 py-4 font-headline text-4xl text-charcoal transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${0.18 + i * 0.07}s` : "0s" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/start"
            onClick={() => setOpen(false)}
            className={`mt-8 rounded-full bg-charcoal px-6 py-4 text-center font-bold text-cream transition-all duration-500 ${
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDelay: open ? `${0.18 + NAV_LINKS.length * 0.07}s` : "0s" }}
          >
            Start Your Project
          </Link>
        </nav>
      </div>
    </>
  );
}
