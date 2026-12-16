import type { NextConfig } from "next";

/** Build date in Las Vegas ("YYYY-MM-DD"), inlined as a constant so pages can
    drop past events at build time without `new Date()` in a render (which
    Cache Components would make dynamic or revalidating). */
const buildDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Los_Angeles",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

const nextConfig: NextConfig = {
  cacheComponents: true,
  env: {
    BUILD_DATE: buildDate,
  },
  images: {
    // DESIGN.md › Imagery: AVIF/WebP.
    formats: ["image/avif", "image/webp"],
  },
  partialPrefetching: true,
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
