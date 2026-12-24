/**
 * SITE_MODE controls whether search engines may index the site.
 * "preview" (the default) adds noindex everywhere. Only set "live" after
 * `npm run check:launch` passes and MATCH has approved the launch.
 */
export type SiteMode = "preview" | "live";

export function getSiteMode(env: Record<string, string | undefined> = process.env): SiteMode {
  return env.SITE_MODE === "live" ? "live" : "preview";
}

export function isIndexable(env?: Record<string, string | undefined>): boolean {
  return getSiteMode(env) === "live";
}
