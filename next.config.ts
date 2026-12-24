import type { NextConfig } from "next";
import { isIndexable } from "./src/lib/site-mode.ts";

/**
 * Content Security Policy: the site loads only its own scripts, styles, images
 * and fonts. 'unsafe-inline' is needed for Next.js's inline scripts on static
 * pages (nonces would make every page dynamic). Vercel's preview toolbar
 * (vercel.live) is allowed on preview deployments only.
 */
const isVercelPreview = process.env.VERCEL_ENV === "preview";
const toolbar = isVercelPreview ? " https://vercel.live" : "";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${toolbar}`,
  `style-src 'self' 'unsafe-inline'${toolbar}`,
  `img-src 'self' data: blob:${toolbar}`,
  `font-src 'self'${toolbar}`,
  `connect-src 'self'${toolbar}`,
  `frame-src${isVercelPreview ? " https://vercel.live" : " 'none'"}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/webp"],
    dangerouslyAllowSVG: false,
  },
  async headers() {
    const headers = [...securityHeaders];
    if (!isIndexable()) headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    return [{ source: "/:path*", headers }];
  },
};

export default nextConfig;
