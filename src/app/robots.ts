import type { MetadataRoute } from "next";
import { isIndexable } from "@/lib/site-mode";

export default function robots(): MetadataRoute.Robots {
  return isIndexable() ? { rules: { userAgent: "*", allow: "/" } } : { rules: { userAgent: "*", disallow: "/" } };
}
