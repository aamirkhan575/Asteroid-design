import type { NextConfig } from "next";

/**
 * Security and caching headers applied to every route.
 * Google uses HTTPS and page experience as ranking signals, so these are part of the SEO setup.
 */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/:all*(svg|png|jpg|webp|avif|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    // Common keyword variations people type or link to, consolidated onto one canonical URL each.
    return [
      { source: "/web-design-dubai", destination: "/website-design-dubai", permanent: true },
      { source: "/web-design-uae", destination: "/website-design-uae", permanent: true },
      { source: "/3d-websites", destination: "/3d-website-design", permanent: true },
    ];
  },
};

export default nextConfig;
