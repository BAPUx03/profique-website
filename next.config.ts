import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Vercel keeps each optimized (resized WebP) image for 31 days instead of 4 hours: fewer re-encodes, faster repeat loads.
  images: { minimumCacheTTL: 2678400 },
  headers: async () => [
    // Nobody can place the admin panel inside another page.
    { source: "/admin", headers: [{ key: "X-Frame-Options", value: "DENY" }, { key: "Referrer-Policy", value: "no-referrer" }] },
    // Public media: browsers reuse it for a day, then refresh in the background. Vercel's default makes every visit re-check every file.
    ...["/work/:path*", "/reels/:path*", "/brand/:path*", "/placeholders/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
    })),
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
