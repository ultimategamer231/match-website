/**
 * Spam protection without a third-party CAPTCHA (build prompt section 12):
 * a hidden "website" field people never see, a minimum fill-in time, and a
 * per-address rate limit.
 *
 * The rate limit lives in memory, so it is per server instance: good against
 * casual abuse, not a determined attacker. Add a Vercel Firewall rule or a
 * shared store when real sending is switched on.
 */
export const HONEYPOT_FIELD = "website";
export const STARTED_FIELD = "startedAt";
export const MIN_FILL_MS = 2500;

export function isHoneypotFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim() !== "";
}

/** startedAt is set by the browser when the form appears. Without JavaScript it is absent, and the check is skipped. */
export function isTooFast(startedAt: unknown, now = Date.now()): boolean {
  if (typeof startedAt !== "string" || startedAt === "") return false;
  const t = Number(startedAt);
  if (!Number.isFinite(t)) return true;
  return now - t < MIN_FILL_MS;
}

const WINDOW_MS = 10 * 60 * 1000;
/** Submissions allowed per form, per address, per 10 minutes. FORM_RATE_LIMIT overrides it (used by tests). */
function maxPerWindow(): number {
  const n = Number(process.env.FORM_RATE_LIMIT);
  return Number.isInteger(n) && n > 0 ? n : 5;
}
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= maxPerWindow()) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return false;
}

export function resetRateLimit(): void {
  hits.clear();
}
