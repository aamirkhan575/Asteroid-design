import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { fontVariables } from "./fonts";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/seo/Analytics";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Cursor, GlCanvas, WhatsAppFloat } from "@/components/layout/Chrome";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { Experience } from "@/experience/Experience";

import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/chrome.css";
import "@/styles/sections.css";
import "@/styles/landing.css";
import "@/styles/footer.css";
import "@/styles/responsive.css";

const DEFAULT_TITLE = "Asteroid | Premium Design Studio";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: DEFAULT_TITLE, template: "%s | Asteroid" },
  description: site.description,
  applicationName: site.legalName,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "Web design",
  formatDetection: { telephone: true, email: true, address: false },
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
    type: "website",
    siteName: site.legalName,
    locale: site.locale,
    url: site.url,
    title: DEFAULT_TITLE,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: site.description },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    "geo.region": "AE-AZ",
    "geo.placename": "Abu Dhabi",
    "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
    ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#04050a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/** Runs before paint: marks JS as available so the loader and reveal states only apply with JS. */
const bootScript = `document.documentElement.classList.add('js','is-loading');`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <GlCanvas />
        <Cursor />
        <SiteHeader />
        <MobileMenu />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <Experience />
        <Analytics />
      </body>
    </html>
  );
}
