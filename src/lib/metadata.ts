import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/content";

/**
 * Title, description, canonical address and social sharing tags for one page.
 * Next.js replaces (not merges) openGraph per page, so the shared parts are repeated here.
 */
export function pageMetadata({ title, description, path, absoluteTitle }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const s = getSiteSettings();
  const fullTitle = absoluteTitle ? title : `${title} | ${s.shortName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: s.name,
      locale: "en_US",
      title: fullTitle,
      description,
      url: path,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${s.name} logo and motto: ${s.motto}` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og-image.png"] },
  };
}
