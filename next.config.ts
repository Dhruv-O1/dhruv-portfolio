import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Easter egg for people who read the Network tab. See DESIGN.md ("Easter eggs").
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "x-built-by", value: "Dhruv Vaishnav" },
          { key: "x-hiring", value: "open to roles from Feb 2027" },
        ],
      },
    ];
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
