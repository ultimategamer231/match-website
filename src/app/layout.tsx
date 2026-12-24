import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { getSiteSettings } from "@/lib/content";
import { isIndexable } from "@/lib/site-mode";
import { getSiteUrl } from "@/lib/site-url";
import "@/styles/globals.css";

const atkinson = localFont({
  src: "../fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-atkinson",
  fallback: ["Verdana", "sans-serif"],
});

const settings = getSiteSettings();

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: settings.shortName, template: `%s | ${settings.shortName}` },
  description: `${settings.name}: ${settings.motto}.`,
  applicationName: settings.shortName,
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  openGraph: {
    type: "website",
    siteName: settings.name,
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${settings.name} logo and motto: ${settings.motto}` }],
  },
  twitter: { card: "summary_large_image" },
  // No Organization structured data until MATCH's details are verified (brief section 10).
};

export const viewport: Viewport = {
  themeColor: "#123B82",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={atkinson.variable}>
      <body>
        <SkipLink />
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
