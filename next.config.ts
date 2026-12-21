import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The funnel used to live on separate pages; keep old links working.
  async redirects() {
    return ["/get-started", "/book", "/thank-you"].map((source) => ({
      source,
      destination: "/#book",
      permanent: false,
    }));
  },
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
