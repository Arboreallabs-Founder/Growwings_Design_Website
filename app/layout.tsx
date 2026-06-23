import type { Metadata, Viewport } from "next";
import { Playfair_Display, Nunito } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { SiteBackground } from "@/components/three/SiteBackground";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd } from "@/components/seo/JsonLd";
import { BASE_URL, ORG, organizationLd, websiteLd } from "@/lib/seo";

// Loaded as a VARIABLE font (no fixed `weight`) so the weight axis (400–900)
// can interpolate to any value — used by the cursor-driven interactive headline.
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Grow Wings Studio — Serious Thinking. Playful Design.",
    template: "%s — Grow Wings Studio",
  },
  description:
    "Grow Wings Studio is a brand & digital design studio. We help ambitious brands clarify what they do, why it matters, and how to communicate it — through Brand, Website, Content and Growth sprints.",
  applicationName: "Grow Wings Studio",
  keywords: [...ORG.keywords],
  authors: [{ name: "Grow Wings Studio", url: BASE_URL }],
  creator: "Grow Wings Studio",
  publisher: "Grow Wings Studio",
  category: "Design",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Grow Wings Studio — Serious Thinking. Playful Design.",
    description:
      "A thoughtful brand & digital studio. Brand, Website, Content and Growth sprints designed to deliver momentum.",
    url: BASE_URL,
    siteName: "Grow Wings Studio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grow Wings Studio — Serious Thinking. Playful Design.",
    description:
      "A thoughtful brand & digital studio. Serious thinking, playful design.",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F6F0E8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${nunito.variable}`}>
      <body className="grain font-body antialiased">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <SmoothScrollProvider>
          <SiteBackground />
          <CustomCursor />
          <SiteHeader />
          <main className="relative z-[2]">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
