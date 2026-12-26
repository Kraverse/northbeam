import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Keep Cache Components disabled until the OpenNext Worker runtime supports its timer behavior.
  cacheComponents: false,
  partialPrefetching: false,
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
