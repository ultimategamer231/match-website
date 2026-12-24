import type { MetadataRoute } from "next";
import { isIndexable } from "@/lib/site-mode";
import { getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", getSiteUrl()).toString() };
}
