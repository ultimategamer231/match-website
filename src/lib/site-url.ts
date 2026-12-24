/**
 * The site's public address, for sitemaps and sharing links.
 * Set NEXT_PUBLIC_SITE_URL once MATCH's domain is connected; until then
 * Vercel's own address is used.
 */
export function getSiteUrl(env: Record<string, string | undefined> = process.env): URL {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return new URL(explicit);
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}
