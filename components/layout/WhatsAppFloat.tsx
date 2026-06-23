"use client";

import { useEffect, useState } from "react";

/**
 * Floating WhatsApp ping button (per the contact brief). Slides in after a
 * little scroll so it doesn't compete with the hero. Sits below the cursor
 * layer and stays touch-friendly.
 */
export function WhatsAppFloat() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="https://wa.me/910000000000"
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="link"
      aria-label="Chat with us on WhatsApp"
      className={`group fixed bottom-6 right-6 z-[90] flex items-center gap-3 rounded-full bg-teal py-3 pl-3 pr-5 text-cream shadow-[0_12px_40px_rgba(51,153,155,0.35)] transition-all duration-500 ease-smooth hover:bg-charcoal ${
        shown ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
      }`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/15">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.04c-.25.69-1.44 1.32-1.98 1.4-.53.08-1.2.11-1.94-.12-.45-.14-1.02-.33-1.76-.65-3.1-1.34-5.12-4.46-5.28-4.66-.16-.21-1.27-1.69-1.27-3.22s.8-2.29 1.09-2.6c.28-.31.62-.39.83-.39.21 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.07.93 2.22.08.15.13.32.02.53-.1.21-.16.34-.31.53-.16.18-.33.41-.47.55-.16.16-.32.33-.14.64.18.31.8 1.31 1.71 2.12 1.18 1.05 2.17 1.38 2.48 1.53.31.16.49.13.67-.08.18-.21.77-.9.98-1.21.21-.31.41-.26.69-.16.28.1 1.79.84 2.1 1 .31.15.51.23.59.36.08.13.08.74-.17 1.43z" />
        </svg>
      </span>
      <span className="text-sm font-bold">Ping us</span>
    </a>
  );
}
