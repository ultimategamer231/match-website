import type { MetadataRoute } from "next";
import { getPrograms } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const paths = ["/", "/about-us", "/programs", ...getPrograms().map((p) => `/programs/${p.slug}`), "/our-impact", "/news", "/gallery", "/get-involved", "/contact-us"];
  return paths.map((path) => ({ url: new URL(path, base).toString(), changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
